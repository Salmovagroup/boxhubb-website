<?php
/**
 * Customer replies to CRM emails: parsing and saving (runs in the web PHP, which has PDO and SQLite).
 * lib/inbound.php (the cPanel pipe for bookings@) only queues each raw email in ~/boxhubb-crm/inbox/ and wakes crm/inbox.php,
 * because the server's command line PHP has no database drivers. The queue is also emptied on every CRM stats call.
 * A reply is matched to its lead by
 *   1. In-Reply-To / References (CRM emails carry Message-IDs like <bx1015.abc@boxhubblondon.com>),
 *   2. a BX reference in the subject (only when the sender is that lead's customer),
 *   3. the sender's address (their most recent lead from the last 180 days),
 * and saved on that lead as a "Customer reply". Unmatched mail stays in the mailbox only, so spam never becomes a lead.
 */
declare(strict_types=1);
require_once __DIR__ . '/db.php';
if (!function_exists('str_starts_with')) { function str_starts_with(string $h, string $n): bool { return strncmp($h, $n, strlen($n)) === 0; } }
if (!function_exists('str_ends_with')) { function str_ends_with(string $h, string $n): bool { return $n === '' || substr($h, -strlen($n)) === $n; } }
if (!function_exists('str_contains')) { function str_contains(string $h, string $n): bool { return $n === '' || strpos($h, $n) !== false; } }

function inb_dir(): string { $d = crm_data_dir() . '/inbox'; if (!is_dir($d)) @mkdir($d, 0700, true); return $d; }

/** The shared key the pipe uses to wake crm/inbox.php. Kept outside public_html, never in the repo. */
function inb_key(): string {
  $f = crm_data_dir() . '/inbound.key';
  if (!is_file($f)) { @file_put_contents($f, bin2hex(random_bytes(24))); @chmod($f, 0600); }
  return trim((string)@file_get_contents($f));
}

/** Processes every queued email (oldest first). Safe to call often: a lock stops two runs at once. */
function inb_process_queue(int $max = 30): int {
  inb_key(); // makes sure the pipe has a key to wake crm/inbox.php with
  $files = glob(inb_dir() . '/*.eml') ?: [];
  if (!$files) return 0;
  $lock = @fopen(crm_data_dir() . '/inbound.lock', 'c');
  if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) return 0;
  sort($files);
  $n = 0;
  foreach (array_slice($files, 0, $max) as $f) {
    $raw = (string)@file_get_contents($f);
    @unlink($f);
    if ($raw === '') continue;
    try { inb_process_raw($raw); $n++; } catch (Throwable $e) { inb_log('error: ' . $e->getMessage()); }
  }
  flock($lock, LOCK_UN);
  return $n;
}

function inb_log(string $m): void { @file_put_contents(crm_data_dir() . '/inbound.log', gmdate('c') . ' ' . $m . "\n", FILE_APPEND); }

/** Splits a raw message (or MIME part) into [headers array (lower case name => value), body]. */
function inb_split(string $raw): array {
  $raw = str_replace("\r\n", "\n", $raw);
  $pos = strpos($raw, "\n\n");
  $head = $pos === false ? $raw : substr($raw, 0, $pos);
  $body = $pos === false ? '' : substr($raw, $pos + 2);
  $head = preg_replace("/\n[ \t]+/", ' ', $head); // unfold
  $h = [];
  foreach (explode("\n", $head) as $line) {
    if (!preg_match('/^([\w-]+):\s*(.*)$/', $line, $m)) continue;
    $k = strtolower($m[1]);
    $h[$k] = isset($h[$k]) ? $h[$k] . "\n" . $m[2] : $m[2];
  }
  return [$h, $body];
}

function inb_header_decode(string $v): string {
  // The server's command line PHP has no iconv, so use mbstring when it is there, else decode by hand.
  if (function_exists('iconv_mime_decode')) { $d = @iconv_mime_decode($v, ICONV_MIME_DECODE_CONTINUE_ON_ERROR, 'UTF-8'); if ($d !== false) return trim($d); }
  if (function_exists('mb_decode_mimeheader')) return trim(mb_decode_mimeheader($v));
  $v = preg_replace('/\?=\s+=\?/', '?==?', $v);
  return trim(preg_replace_callback('/=\?([^?]+)\?([bq])\?([^?]*)\?=/i', function ($m) {
    $t = strtolower($m[2]) === 'b' ? base64_decode($m[3]) : quoted_printable_decode(str_replace('_', ' ', $m[3]));
    return inb_to_utf8((string)$t, $m[1]);
  }, $v));
}

function inb_sub(string $s, int $start, int $len): string { return function_exists('mb_substr') ? mb_substr($s, $start, $len) : substr($s, $start, $len); }

function inb_to_utf8(string $s, string $cs): string {
  $cs = strtolower(trim($cs)) ?: 'utf-8';
  if ($cs === 'utf-8' || $cs === 'us-ascii') return $s;
  if (function_exists('iconv')) { $c = @iconv($cs, 'UTF-8//IGNORE', $s); if ($c !== false) return $c; }
  if (function_exists('mb_convert_encoding')) { try { $c = @mb_convert_encoding($s, 'UTF-8', $cs); if (is_string($c)) return $c; } catch (Throwable $e) {} }
  if (in_array($cs, ['iso-8859-1', 'windows-1252', 'latin1'], true) && function_exists('utf8_encode')) return @utf8_encode($s);
  return $s;
}

function inb_param(string $header, string $name): string {
  return preg_match('/' . $name . '\s*=\s*"?([^";]+)"?/i', $header, $m) ? trim($m[1]) : '';
}

function inb_decode_body(string $body, array $h): string {
  $enc = strtolower(trim($h['content-transfer-encoding'] ?? ''));
  if ($enc === 'base64') $body = (string)base64_decode(preg_replace('/\s+/', '', $body));
  elseif ($enc === 'quoted-printable') $body = quoted_printable_decode($body);
  $cs = inb_param($h['content-type'] ?? '', 'charset') ?: 'UTF-8';
  return inb_to_utf8($body, $cs);
}

/** Walks the MIME tree and returns [plain text, html, attachment count]. */
function inb_parts(string $raw, int $depth = 0): array {
  [$h, $body] = inb_split($raw);
  $ct = strtolower($h['content-type'] ?? 'text/plain');
  $disp = strtolower($h['content-disposition'] ?? '');
  if ($depth < 6 && str_starts_with($ct, 'multipart/')) {
    $b = inb_param($h['content-type'], 'boundary');
    if ($b === '') return ['', '', 0];
    $text = ''; $html = ''; $att = 0;
    foreach (preg_split('/\n--' . preg_quote($b, '/') . '(--)?[ \t]*\n?/', "\n" . $body) as $i => $part) {
      if ($i === 0 || trim($part) === '') continue;
      [$t, $hh, $a] = inb_parts($part, $depth + 1);
      if ($text === '' && $t !== '') $text = $t;
      if ($html === '' && $hh !== '') $html = $hh;
      $att += $a;
    }
    return [$text, $html, $att];
  }
  if (str_contains($disp, 'attachment') || (!str_starts_with($ct, 'text/') && !str_starts_with($ct, 'message/'))) return ['', '', 1];
  $d = inb_decode_body($body, $h);
  return str_starts_with($ct, 'text/html') ? ['', $d, 0] : [$d, '', 0];
}

function inb_html_to_text(string $html): string {
  $html = preg_replace('~<(script|style|head)[^>]*>.*?</\1>~is', '', $html);
  $html = preg_replace('~<blockquote.*$~is', '', $html); // quoted history in most webmail
  $html = preg_replace('~<div[^>]+(gmail_quote|divRplyFwdMsg|OutlookMessageHeader)[^>]*>.*$~is', '', $html);
  $html = preg_replace('~<(br|/p|/div|/tr|/h\d|/li)[^>]*>~i', "\n", $html);
  return html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/** Keeps only the new part of a reply: drops the quoted earlier email and the usual reply headers. */
function inb_strip_quote(string $text): string {
  $text = str_replace(["\r\n", "\r", "\xC2\xA0"], ["\n", "\n", ' '], $text);
  // Gmail and Apple Mail often wrap "On <date> <name> wrote:" over two or three lines.
  $text = ltrim(preg_replace('/\n[ \t]*On [^\n]{4,250}?(\n[^\n]{0,120}?){0,2}wrote:.*$/s', '', "\n" . $text));
  $out = [];
  foreach (explode("\n", $text) as $line) {
    $t = trim($line);
    if (preg_match('/^On .{4,200}wrote:?$/i', $t) || preg_match('/^-{2,}\s*Original Message\s*-{2,}/i', $t)
      || preg_match('/^(From|Sent|De|Von):\s.+/i', $t) && count($out) > 0 && preg_match('/@|Boxhubb/i', $t)
      || preg_match('/^_{10,}$/', $t) || $t === 'Sent from my iPhone' || preg_match('/^Get Outlook for/i', $t)) break;
    if (str_starts_with($t, '>')) continue;
    $out[] = rtrim($line);
  }
  $s = trim(preg_replace("/\n{3,}/", "\n\n", implode("\n", $out)));
  return $s;
}

/** Short alert to the team inbox: "New customer reply in your CRM", with a button to open the lead. */
function inb_notify(int $leadId, string $who, string $subject, string $msg): void {
  $to = 'boxhubblondon@gmail.com';
  $from = 'noreply@boxhubblondon.com';
  $e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
  $ref = crm_ref($leadId);
  $url = 'https://boxhubblondon.com/crm/#/lead/' . $leadId;
  $flat = trim(preg_replace('/\s+/', ' ', $msg));
  $snip = inb_sub($flat, 0, 300);
  $html = '<!doctype html><html><body style="margin:0;background:#f4f7ee;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:0 auto;padding:24px">'
    . '<div style="background:#013726;color:#fff;padding:18px 22px;border-radius:12px 12px 0 0"><div style="font-size:13px;opacity:.8">Boxhubb CRM</div>'
    . '<div style="font-size:20px;font-weight:700;margin-top:4px">New customer reply in your CRM</div></div>'
    . '<div style="background:#fff;padding:20px 22px;border-radius:0 0 12px 12px;color:#10240f">'
    . '<p style="margin:0 0 6px"><b>' . $e($who) . '</b> replied on lead <b>' . $e($ref) . '</b>.</p>'
    . '<p style="margin:0 0 6px;color:#5b6b52;font-size:13px">Subject: ' . $e(inb_sub($subject, 0, 160)) . '</p>'
    . '<p style="margin:12px 0 18px;padding:12px 14px;background:#eef5e1;border-radius:8px;line-height:1.5">' . $e($snip) . ($snip !== $flat ? '...' : '') . '</p>'
    . '<p style="margin:0"><a href="' . $url . '" style="background:#72a303;color:#fff;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:700">Open in CRM</a></p>'
    . '<p style="margin:16px 0 0;font-size:12px;color:#8a9680">Please answer from the CRM so the conversation stays on the lead.</p>'
    . '</div></div></body></html>';
  $text = "New customer reply in your CRM\n\n$who replied on lead $ref.\nSubject: $subject\n\n$snip\n\nOpen in CRM: $url";
  $b = 'bxn' . bin2hex(random_bytes(8));
  $headers = "From: Boxhubb CRM <$from>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$b\"\r\nX-Mailer: Boxhubb CRM";
  $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n"
    . "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n--$b--";
  $subj = '=?UTF-8?B?' . base64_encode("New customer reply in your CRM: $who ($ref)") . '?=';
  if (!@mail($to, $subj, $body, $headers, '-f' . $from)) inb_log("notify failed for $ref");
}

function inb_addr(string $v): string {
  if (preg_match('/<([^>]+)>/', $v, $m)) $v = $m[1];
  return strtolower(trim($v, " \t\"'"));
}


function inb_process_raw(string $raw): void {
  [$h] = inb_split($raw);
  $from = inb_addr(inb_header_decode($h['from'] ?? ''));
  $fromName = trim(preg_replace('/<[^>]*>/', '', inb_header_decode($h['from'] ?? '')), " \t\"'");
  $subject = inb_header_decode($h['subject'] ?? '');
  // Ignore bounces, auto replies and mail we sent ourselves.
  if ($from === '' || preg_match('/^(mailer-daemon|postmaster|no-?reply|bounce)/i', $from) || str_ends_with($from, '@boxhubblondon.com')) { inb_log("skipped system or own mail from $from"); return; }
  if (preg_match('/^auto-/i', trim($h['auto-submitted'] ?? '')) || isset($h['x-autoreply']) || preg_match('/bulk|junk|list/i', $h['precedence'] ?? '')) return;

  $db = crm_db();
  $leadId = 0; $how = '';
  if (preg_match_all('/<bx(\d{4,})\./i', ($h['in-reply-to'] ?? '') . ' ' . ($h['references'] ?? ''), $m)) {
    $leadId = (int)end($m[1]) - 1000; $how = 'thread';
  }
  if (!$leadId && preg_match('/\bBX-?(\d{4,})\b/i', $subject, $m)) { $leadId = (int)$m[1] - 1000; $how = 'subject'; }
  if ($leadId) {
    $st = $db->prepare('SELECT id, email FROM leads WHERE id = ?'); $st->execute([$leadId]);
    $row = $st->fetch();
    // A reference only counts when the sender is that lead's customer, or the reply is in our thread.
    if (!$row || ($how === 'subject' && strcasecmp((string)$row['email'], $from) !== 0)) $leadId = 0;
  }
  if (!$leadId) {
    $st = $db->prepare("SELECT id FROM leads WHERE email = ? COLLATE NOCASE AND created_at >= ? ORDER BY created_at DESC LIMIT 1");
    $st->execute([$from, gmdate('Y-m-d', strtotime('-180 days'))]);
    $ids = $st->fetchAll(PDO::FETCH_COLUMN);
    if ($ids) { $leadId = (int)$ids[0]; $how = 'sender'; }
  }
  if (!$leadId) { inb_log("unmatched from $from: " . inb_sub($subject, 0, 80)); return; }

  [$text, $html, $att] = inb_parts($raw);
  $msg = $text !== '' ? $text : inb_html_to_text($html);
  $msg = inb_strip_quote($msg);
  if ($msg === '') $msg = '(No message text. Open the bookings@ mailbox to see it.)';
  $msg = inb_sub($msg, 0, 8000);
  $body = 'Reply from ' . ($fromName !== '' && strcasecmp($fromName, $from) !== 0 ? "$fromName <$from>" : $from) . "\nSubject: " . inb_sub($subject, 0, 200) . "\n\n" . $msg
    . ($att ? "\n\n(" . $att . ' attachment' . ($att > 1 ? 's' : '') . ' in the bookings@boxhubblondon.com mailbox)' : '');
  crm_log($leadId, null, 'email_in', $body);
  $db->prepare('UPDATE leads SET updated_at = ? WHERE id = ?')->execute([crm_now(), $leadId]);
  inb_log("saved reply from $from on " . crm_ref($leadId) . " ($how)");
  inb_notify($leadId, $fromName !== '' ? $fromName : $from, $subject, $msg);
}
