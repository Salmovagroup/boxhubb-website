<?php
/**
 * cPanel lead handler for the static Boxhubb site.
 * The quote and contact forms POST JSON to /api/lead, which .htaccess rewrites here.
 * 1. The lead is emailed to LEAD_TO as a clear HTML email (plain text included), with Reply-To set to the customer.
 * 2. The customer gets a short confirmation email, with Reply-To set to Boxhubb.
 * 3. Every lead is also appended to a private CSV log outside public_html, so nothing is lost if an email bounces.
 * 4. Every lead is saved in the Boxhubb CRM (Sales > Leads) at /crm/, before any email is sent.
 * If sending fails, the form shows WhatsApp and email buttons instead.
 */
const LEAD_TO = 'boxhubblondon@gmail.com';
const BRAND = 'Boxhubb London';
const PHONE = '07909 930555';
const WHATSAPP = 'https://wa.me/447909930555';

header('Content-Type: application/json');
header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
$raw = file_get_contents('php://input');
if (strlen($raw) > 20000) { http_response_code(413); echo '{"ok":false}'; exit; }
$d = json_decode($raw, true);
if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
if (!empty($d['website'])) { echo '{"ok":true}'; exit; } // honeypot: bots fill the hidden field

$home = dirname($_SERVER['DOCUMENT_ROOT'] ?: __DIR__);
$store = $home . '/boxhubb-leads';
if (!is_dir($store)) @mkdir($store, 0700, true);

// Simple flood protection: at most 5 submissions per IP every 10 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rl = $store . '/rate-' . md5($ip);
$hits = array_filter(array_map('intval', @file($rl, FILE_IGNORE_NEW_LINES) ?: []), fn($t) => $t > time() - 600);
if (count($hits) >= 5) { http_response_code(429); echo '{"ok":false}'; exit; }
$hits[] = time();
@file_put_contents($rl, implode("\n", $hits));

$clean = fn($v) => trim(str_replace(["\r", "\n"], ' ', substr((string)$v, 0, 2000)));
$name = $clean($d['name'] ?? '');
$email = $clean($d['email'] ?? '');
$phoneRaw = $clean($d['phone'] ?? '');
$phone = preg_replace('/\D/', '', $phoneRaw);
$isChat = ($d['form'] ?? '') === 'chat'; // chat call back requests only ask for a name and number
$hasEmail = (bool)filter_var($email, FILTER_VALIDATE_EMAIL);
if (strlen($name) < 2 || strlen($phone) < 9 || (!$hasEmail && !$isChat)) { http_response_code(422); echo '{"ok":false}'; exit; }

$isContact = ($d['form'] ?? '') === 'contact' || $isChat;
$isBooking = ($d['form'] ?? '') === 'booking'; // quick booking form at the top of the luggage pages
$kind = $isChat ? 'Call back request' : ($isContact ? 'Contact message' : ($isBooking ? 'Booking request' : 'Quote request'));
$service = $clean($d['service'] ?? ($isChat ? 'Website chat' : ($isContact ? 'General enquiry' : 'Removal')));
$first = explode(' ', $name)[0];

// Readable labels for the fields the forms send.
$labels = [
  'service' => 'Service', 'opt' => 'Size or option', 'sub' => 'Exact service', 'how' => 'How it should work',
  'from' => 'From / collect from', 'fromFloor' => 'Floor (from)', 'fromLift' => 'Lift (from)',
  'to' => 'To / deliver to', 'toFloor' => 'Floor (to)', 'toLift' => 'Lift (to)',
  'date' => 'Date', 'slot' => 'Time', 'returnDate' => 'Return date', 'returnSlot' => 'Return time', 'itemsList' => 'Items', 'heavy' => 'Heaviest item',
  'extras' => 'Extras', 'other' => 'Other items', 'name' => 'Name', 'phone' => 'Phone', 'email' => 'Email',
  'contact' => 'Preferred contact', 'subject' => 'Subject', 'msg' => 'Message', 'message' => 'Message', 'notes' => 'Notes', 'page' => 'Sent from page',
];
// Where the visitor came from (Google Ads, Google search, Facebook, direct...), worked out in the CRM layer.
$attr = is_array($d['attr'] ?? null) ? $d['attr'] : [];

// ---------- 4. Save to the CRM first, so the lead is kept even if email fails ----------
$crmId = null;
$crmChannel = '';
try {
  require_once __DIR__ . '/crm/lib/db.php';
  $crmId = crm_add_web_lead($d, $isContact, $isChat);
  $crmChannel = crm_channel($attr);
} catch (Throwable $e) {
  error_log('Boxhubb CRM lead save failed: ' . $e->getMessage());
}

$rows = [];
foreach ($labels as $k => $label) {
  if (!isset($d[$k])) continue;
  $v = $d[$k];
  if (is_array($v)) $v = implode(', ', array_map('strval', $v));
  $v = $clean($v);
  if ($v === '' || ($k === 'opt' && $isContact)) continue;
  if ($k === 'fromLift' || $k === 'toLift') { if ($v === 'Not needed') continue; }
  if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $v)) $v = date('D j M Y', strtotime($v));
  $rows[$label] = $v;
}
if ($crmChannel !== '') $rows['Came from'] = $crmChannel;
if ($crmId) $rows['CRM reference'] = crm_ref($crmId);

$esc = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
$host = preg_replace(['/^www\./', '/:\d+$/'], '', $_SERVER['HTTP_HOST'] ?? 'boxhubblondon.com');
$from = 'noreply@' . $host;
$logo = 'https://' . $host . '/images/boxhubb-logo.png';
$when = date('D j M Y, H:i');
$waCustomer = 'https://wa.me/44' . ltrim(preg_replace('/^44/', '', $phone), '0');

// ---------- 1. Email to Boxhubb ----------
$tr = '';
foreach ($rows as $l => $v) $tr .= '<tr><td style="padding:8px 12px;border-bottom:1px solid #e6ecd9;color:#5b6b52;width:38%;vertical-align:top">' . $esc($l) . '</td><td style="padding:8px 12px;border-bottom:1px solid #e6ecd9;color:#10240f;font-weight:600">' . nl2br($esc($v)) . '</td></tr>';
$html = '<!doctype html><html><body style="margin:0;background:#f4f7ee;font-family:Arial,Helvetica,sans-serif">'
  . '<div style="max-width:620px;margin:0 auto;padding:24px"><div style="padding:0 0 14px"><img src="' . $logo . '" alt="' . BRAND . '" width="170" style="width:170px;height:auto"></div>'
  . '<div style="background:#0f3a24;color:#fff;padding:18px 22px;border-radius:12px 12px 0 0"><div style="font-size:13px;opacity:.8">New lead in your CRM: ' . $esc(strtolower($kind)) . ' from the website</div>'
  . '<div style="font-size:20px;font-weight:700;margin-top:4px">' . $esc($service) . '</div></div>'
  . '<div style="background:#fff;padding:18px 22px;border-radius:0 0 12px 12px">'
  . '<p style="margin:0 0 14px;color:#10240f">Reply to this email to answer <b>' . $esc($name) . '</b> directly, or contact them now:</p>'
  . '<p style="margin:0 0 18px"><a href="tel:+' . $esc($phone) . '" style="background:#72a303;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;margin-right:8px">Call ' . $esc($phoneRaw) . '</a>'
  . '<a href="' . $esc($waCustomer) . '" style="background:#0f3a24;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;margin-right:8px">WhatsApp</a>'
  . ($crmId ? '<a href="https://' . $esc($host) . '/crm/#/lead/' . $crmId . '" style="background:#fff;color:#0f3a24;border:2px solid #0f3a24;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700">Open in CRM</a>' : '')
  . '</p>'
  . '<table style="width:100%;border-collapse:collapse;font-size:14px">' . $tr . '</table>'
  . '<p style="margin:16px 0 0;font-size:12px;color:#8a9680">Received ' . $esc($when) . ' via ' . $esc($host) . '</p>'
  . '</div></div></body></html>';
$text = "New $kind from the website\n\n";
foreach ($rows as $l => $v) $text .= "$l: $v\n";
$text .= "\nReceived $when via $host";

function send_mail($to, $subject, $html, $text, $from, $fromName, $replyTo) {
  $b = 'bx' . bin2hex(random_bytes(8));
  $headers = [
    'From: ' . mb_encode_mimeheader($fromName, 'UTF-8') . " <$from>",
    'Reply-To: ' . $replyTo,
    'MIME-Version: 1.0',
    "Content-Type: multipart/alternative; boundary=\"$b\"",
    'X-Mailer: Boxhubb website',
  ];
  // Base64 keeps every line under 76 characters, so mail servers never reject the message for long lines.
  $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n"
    . "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n--$b--";
  return @mail($to, mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . $from);
}

$subject = "New lead in your CRM: $kind, $service from $name";
$ok = send_mail(LEAD_TO, $subject, $html, $text, $from, BRAND . ' Website', $hasEmail ? "$name <$email>" : BRAND . ' <' . LEAD_TO . '>');
if ($crmId) { try { crm_mark_emailed($crmId, (bool)$ok); } catch (Throwable $e) {} }

// ---------- 2. Confirmation to the customer ----------
if ($ok && $hasEmail) {
  $tr = '';
  foreach ($rows as $l => $v) if (!in_array($l, ['Sent from page', 'Came from', 'CRM reference'], true)) $tr .= '<tr><td style="padding:8px 12px;border-bottom:1px solid #e6ecd9;color:#5b6b52;width:38%;vertical-align:top">' . $esc($l) . '</td><td style="padding:8px 12px;border-bottom:1px solid #e6ecd9;color:#10240f;font-weight:600">' . nl2br($esc($v)) . '</td></tr>';
  $waText = "Hello Boxhubb, I just sent this enquiry on your website:\n\n";
  foreach ($rows as $l => $v) if (!in_array($l, ['Sent from page', 'Came from', 'CRM reference'], true)) $waText .= "$l: $v\n";
  $waLink = WHATSAPP . '?text=' . rawurlencode($waText);
  $btn = 'display:inline-block;padding:13px 20px;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;margin:4px 6px 4px 0';
  $ch = '<!doctype html><html><body style="margin:0;background:#f4f7ee;font-family:Arial,Helvetica,sans-serif">'
    . '<div style="max-width:600px;margin:0 auto;padding:24px">'
    . '<div style="text-align:center;padding:8px 0 18px"><img src="' . $logo . '" alt="' . BRAND . '" width="200" style="width:200px;height:auto"></div>'
    . '<div style="background:#0f3a24;border-radius:14px 14px 0 0;padding:28px 26px;color:#fff;text-align:center">'
    . '<div style="font-size:24px;font-weight:700;line-height:1.3">Thanks for your enquiry, ' . $esc($first) . '!</div>'
    . '<div style="margin-top:10px;display:inline-block;background:#72a303;color:#fff;padding:8px 16px;border-radius:999px;font-weight:700;font-size:14px">Our team will respond in the next 15 minutes</div>'
    . '</div>'
    . '<div style="background:#fff;border-radius:0 0 14px 14px;padding:24px 26px;color:#10240f">'
    . '<p style="margin:0 0 16px;line-height:1.6">We have received your ' . $esc(strtolower($kind)) . ' and one of our team is looking at it now. Here is a copy of what you sent:</p>'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px">' . $tr . '</table>'
    . '<p style="margin:22px 0 10px;line-height:1.6"><b>Want an even faster reply?</b> Send the same enquiry to us on WhatsApp with one tap, and add photos of any large items.</p>'
    . '<p style="margin:0 0 8px"><a href="' . $esc($waLink) . '" style="' . $btn . ';background:#25d366;color:#fff">Send on WhatsApp</a>'
    . '<a href="tel:' . $esc(str_replace(' ', '', PHONE)) . '" style="' . $btn . ';background:#0f3a24;color:#fff">Call ' . PHONE . '</a></p>'
    . '<p style="margin:18px 0 0;line-height:1.6;color:#5b6b52;font-size:14px">To add anything, simply reply to this email.</p>'
    . '<p style="margin:18px 0 0">The ' . BRAND . ' team</p>'
    . '</div>'
    . '<p style="text-align:center;color:#8a9680;font-size:12px;margin:16px 0 0">' . BRAND . ' | Removals, storage and luggage services | <a href="https://' . $esc($host) . '" style="color:#5f8a02">' . $esc($host) . '</a><br>You are receiving this because you sent an enquiry on our website.</p>'
    . '</div></body></html>';
  $ct = "Thanks for your enquiry, $first!\nOur team will respond in the next 15 minutes.\n\nHere is a copy of what you sent:\n\n";
  foreach ($rows as $l => $v) if (!in_array($l, ['Sent from page', 'Came from', 'CRM reference'], true)) $ct .= "$l: $v\n";
  $ct .= "\nWant an even faster reply? Send it on WhatsApp: $waLink\nOr call " . PHONE . ".\n\nTo add anything, reply to this email.\n\nThe " . BRAND . " team";
  send_mail($email, 'Thanks for your enquiry | ' . BRAND, $ch, $ct, $from, BRAND, BRAND . ' <' . LEAD_TO . '>');
}

// ---------- 3. Private backup log ----------
$csv = $store . '/leads.csv';
$new = !file_exists($csv);
if ($fh = @fopen($csv, 'a')) {
  if ($new) fputcsv($fh, array_merge(['Received', 'Type', 'Emailed'], array_keys($labels)));
  $line = [$when, $kind, $ok ? 'yes' : 'FAILED'];
  foreach ($labels as $k => $_) { $v = $d[$k] ?? ''; $line[] = is_array($v) ? implode(', ', $v) : $clean($v); }
  fputcsv($fh, $line);
  fclose($fh);
}

// A lead saved in the CRM counts as received, even if the email alert failed.
$ok = $ok || $crmId;
http_response_code($ok ? 200 : 502);
echo json_encode(['ok' => (bool)$ok]);
