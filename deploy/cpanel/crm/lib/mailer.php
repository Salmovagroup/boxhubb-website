<?php
/**
 * Branded emails sent to customers from inside the CRM (lead page > Email).
 * Sent from bookings@boxhubblondon.com through the hosting mail server, with the sender's signature.
 */
declare(strict_types=1);

const CRM_MAIL_FROM = 'bookings@boxhubblondon.com';
const CRM_MAIL_NAME = 'Boxhubb London';
const CRM_SITE = 'https://boxhubblondon.com';
const CRM_PHONE = '07909 930555';
const CRM_PHONE_E164 = '+447909930555';
const CRM_WHATSAPP = 'https://wa.me/447909930555';
const CRM_ADDRESS = '71 to 75 Shelton Street, Covent Garden, London WC2H 9JQ';
const CRM_LEGAL = 'Boxhubb Ltd, registered in England and Wales, company number 16780868';

function crm_mail_esc(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

/** Plain text the staff member typed becomes safe HTML paragraphs, with links made clickable. */
function crm_mail_paragraphs(string $text): string {
  $out = '';
  foreach (preg_split('/\n\s*\n/', str_replace("\r", '', trim($text))) as $p) {
    if (trim($p) === '') continue;
    $p = nl2br(crm_mail_esc(trim($p)));
    $p = preg_replace('~(https?://[^\s<]+[^\s<.,;:!?)])~', '<a href="$1" style="color:#4f7a02;font-weight:600">$1</a>', $p);
    $out .= '<p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#1d2b24">' . $p . '</p>';
  }
  return $out;
}

/** The enquiry summary shown under the message, so the customer sees what the reply is about. */
function crm_mail_summary(array $l): array {
  $lug = ($l['category'] ?? '') === 'luggage';
  $date = fn($v) => $v ? date('D j M Y', strtotime((string)$v)) : '';
  $rows = [
    'Reference' => crm_ref((int)$l['id']),
    'Service' => (string)($l['service'] ?? ''),
    ($lug ? 'Collect from' : 'From') => (string)($l['from_addr'] ?? ''),
    ($lug ? 'Deliver or return to' : 'To') => (string)($l['to_addr'] ?? ''),
    ($lug ? 'Collection date' : 'Date') => $date($l['job_date'] ?? null),
    ($lug ? 'Return date' : 'Return date') => $date($l['return_date'] ?? null),
    'Number of bags' => $l['bags'] !== null && $l['bags'] !== '' ? (string)$l['bags'] : '',
  ];
  return array_filter($rows, fn($v) => trim((string)$v) !== '');
}

/**
 * Builds the HTML and plain text versions of a customer email.
 * $sender is the signed in user (name, email); $l is the lead row.
 */
function crm_mail_build(array $l, array $sender, string $subject, string $message, bool $withSummary): array {
  $e = 'crm_mail_esc';
  $first = trim(explode(' ', trim((string)$l['name']))[0] ?? '');
  $senderName = trim((string)($sender['name'] ?? '')) ?: 'The Boxhubb team';
  $logo = CRM_SITE . '/images/boxhubb-logo-white.png';
  $summary = $withSummary ? crm_mail_summary($l) : [];

  $sumHtml = '';
  if ($summary) {
    $tr = '';
    foreach ($summary as $k => $v) {
      $tr .= '<tr><td style="padding:9px 0;border-top:1px solid #e3eadf;color:#5a6d64;font-size:13px;width:42%;vertical-align:top">' . $e($k) . '</td>'
        . '<td style="padding:9px 0;border-top:1px solid #e3eadf;color:#013726;font-size:13px;font-weight:700;vertical-align:top">' . $e($v) . '</td></tr>';
    }
    $sumHtml = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 26px;background:#f4f8ee;border:1px solid #e3eadf;border-radius:12px">'
      . '<tr><td style="padding:16px 20px 8px"><div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#4f7a02;font-weight:700;padding-bottom:6px">Your enquiry</div>'
      . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $tr . '</table></td></tr></table>';
  }

  $btn = 'display:inline-block;padding:12px 20px;border-radius:9px;text-decoration:none;font-weight:700;font-size:14px;margin:0 8px 8px 0';
  $html = '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . $e($subject) . '</title></head>'
    . '<body style="margin:0;padding:0;background:#eef2ea;font-family:Montserrat,\'Helvetica Neue\',Arial,sans-serif;-webkit-text-size-adjust:100%">'
    . '<div style="display:none;max-height:0;overflow:hidden;opacity:0">' . $e(mb_substr(preg_replace('/\s+/', ' ', $message), 0, 120)) . '</div>'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2ea"><tr><td align="center" style="padding:28px 12px">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px">'
    // Header
    . '<tr><td style="background:#013726;border-radius:16px 16px 0 0;padding:26px 32px">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
    . '<td><a href="' . CRM_SITE . '"><img src="' . $logo . '" alt="Boxhubb London" width="170" style="display:block;width:170px;height:auto;border:0"></a></td>'
    . '<td align="right" style="color:#a9cf5c;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase">Ref ' . $e(crm_ref((int)$l['id'])) . '</td>'
    . '</tr></table></td></tr>'
    . '<tr><td style="background:#72a303;height:4px;line-height:4px;font-size:0">&nbsp;</td></tr>'
    // Body
    . '<tr><td style="background:#ffffff;padding:34px 32px 10px">'
    . crm_mail_paragraphs($message)
    . $sumHtml
    // Signature
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 24px;border-top:2px solid #72a303"><tr><td style="padding-top:18px">'
    . '<div style="font-size:15px;color:#1d2b24">Kind regards,</div>'
    . '<div style="font-size:17px;font-weight:800;color:#013726;margin-top:10px">' . $e($senderName) . '</div>'
    . '<div style="font-size:13px;color:#5a6d64;margin-top:2px">Bookings Team, Boxhubb London</div>'
    . '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:12px;font-size:13px;line-height:1.9;color:#1d2b24">'
    . '<tr><td style="color:#72a303;font-weight:700;padding-right:10px">T</td><td><a href="tel:' . CRM_PHONE_E164 . '" style="color:#1d2b24;text-decoration:none">' . CRM_PHONE . '</a></td></tr>'
    . '<tr><td style="color:#72a303;font-weight:700;padding-right:10px">W</td><td><a href="' . CRM_WHATSAPP . '" style="color:#1d2b24;text-decoration:none">WhatsApp ' . CRM_PHONE . '</a></td></tr>'
    . '<tr><td style="color:#72a303;font-weight:700;padding-right:10px">E</td><td><a href="mailto:' . CRM_MAIL_FROM . '" style="color:#1d2b24;text-decoration:none">' . CRM_MAIL_FROM . '</a></td></tr>'
    . '<tr><td style="color:#72a303;font-weight:700;padding-right:10px">A</td><td>' . $e(CRM_ADDRESS) . '</td></tr>'
    . '</table></td></tr></table>'
    . '</td></tr>'
    // Call to action band
    . '<tr><td style="background:#f4f8ee;padding:22px 32px 16px;border-top:1px solid #e3eadf">'
    . '<div style="font-size:14px;font-weight:700;color:#013726;margin-bottom:12px">Need a quick answer? We usually reply within 15 minutes.</div>'
    . '<a href="' . CRM_WHATSAPP . '" style="' . $btn . ';background:#25d366;color:#ffffff">Chat on WhatsApp</a>'
    . '<a href="tel:' . CRM_PHONE_E164 . '" style="' . $btn . ';background:#013726;color:#ffffff">Call ' . CRM_PHONE . '</a>'
    . '</td></tr>'
    // Footer
    . '<tr><td style="background:#013726;border-radius:0 0 16px 16px;padding:22px 32px;color:#c9d8cf;font-size:12px;line-height:1.7">'
    . '<div style="color:#ffffff;font-weight:700;font-size:13px">Boxhubb London</div>'
    . '<div>Luggage storage, collection and delivery, removals and storage across London.</div>'
    . '<div style="margin-top:8px"><a href="' . CRM_SITE . '" style="color:#a9cf5c;text-decoration:none;font-weight:700">boxhubblondon.com</a></div>'
    . '<div style="margin-top:10px;color:#8fa79a;font-size:11px">' . $e(CRM_LEGAL) . '. You are receiving this email because you sent an enquiry to Boxhubb London. Simply reply to this email to get in touch.</div>'
    . '</td></tr>'
    . '</table></td></tr></table></body></html>';

  $text = trim(str_replace("\r", '', $message)) . "\n\n";
  if ($summary) {
    $text .= "YOUR ENQUIRY\n";
    foreach ($summary as $k => $v) $text .= "$k: $v\n";
    $text .= "\n";
  }
  $text .= "Kind regards,\n\n$senderName\nBookings Team, Boxhubb London\n"
    . 'Phone and WhatsApp: ' . CRM_PHONE . "\nEmail: " . CRM_MAIL_FROM . "\n" . CRM_ADDRESS . "\n" . CRM_SITE . "\n\n" . CRM_LEGAL . '.';
  return [$html, $text];
}

/** Sends a multipart (text and HTML) email from bookings@. Returns true when the mail server accepted it. */
function crm_mail_send(string $to, string $toName, string $subject, string $html, string $text, int $leadId = 0): bool {
  $b = 'bxc' . bin2hex(random_bytes(8));
  $headers = [
    'From: ' . mb_encode_mimeheader(CRM_MAIL_NAME, 'UTF-8') . ' <' . CRM_MAIL_FROM . '>',
    'Reply-To: ' . mb_encode_mimeheader(CRM_MAIL_NAME, 'UTF-8') . ' <' . CRM_MAIL_FROM . '>',
    // The BX number in the Message-ID lets customer replies find their lead again (lib/inbound.php).
    'Message-ID: <bx' . (1000 + $leadId) . '.' . bin2hex(random_bytes(8)) . '.' . time() . '@boxhubblondon.com>',
    'MIME-Version: 1.0',
    "Content-Type: multipart/alternative; boundary=\"$b\"",
    'X-Mailer: Boxhubb CRM',
  ];
  $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n"
    . "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n--$b--";
  $toName = trim(preg_replace('/["<>,;:\x5c\r\n]+/', ' ', $toName));
  $rcpt = $toName !== '' ? mb_encode_mimeheader($toName, 'UTF-8') . " <$to>" : $to;
  return @mail($rcpt, mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . CRM_MAIL_FROM);
}
