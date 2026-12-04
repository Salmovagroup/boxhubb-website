<?php
/**
 * cPanel lead handler for the static Boxhubb site. The quote and contact forms POST JSON to /api/lead,
 * which .htaccess rewrites here. Each request is emailed to LEAD_TO. If mail fails, the form shows
 * WhatsApp and email buttons, so no lead is lost.
 */
const LEAD_TO = 'info@boxhubb.com';
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
if (!empty($d['website'])) { echo '{"ok":true}'; exit; } // honeypot
$name = trim((string)($d['name'] ?? ''));
$email = trim((string)($d['email'] ?? ''));
$phone = preg_replace('/\D/', '', (string)($d['phone'] ?? ''));
if (strlen($name) < 2 || strlen($phone) < 9 || !filter_var($email, FILTER_VALIDATE_EMAIL)) { http_response_code(422); echo '{"ok":false}'; exit; }
$skip = ['website', 'consent', 'items'];
$lines = [];
foreach ($d as $k => $v) {
  if (in_array($k, $skip, true) || $v === '' || $v === null || $v === false || $v === []) continue;
  if (is_array($v)) $v = implode(', ', array_map('strval', $v));
  $lines[] = ucfirst(preg_replace('/([A-Z])/', ' $1', $k)) . ': ' . substr(str_replace(["\r", "\n"], ' ', (string)$v), 0, 2000);
}
$kind = ($d['form'] ?? '') === 'contact' ? 'Contact message' : 'Quote request';
$subject = $kind . ': ' . substr(preg_replace('/[\r\n]/', '', (string)($d['service'] ?? $name)), 0, 80);
$host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'boxhubb.com');
$headers = "From: Boxhubb website <noreply@$host>\r\nReply-To: " . str_replace(["\r", "\n"], '', $email) . "\r\nContent-Type: text/plain; charset=UTF-8";
$ok = @mail(LEAD_TO, $subject, "New $kind from the Boxhubb website\n\n" . implode("\n", $lines) . "\n\nSent " . date('j M Y H:i'), $headers);
http_response_code($ok ? 200 : 502);
echo json_encode(['ok' => (bool)$ok]);
