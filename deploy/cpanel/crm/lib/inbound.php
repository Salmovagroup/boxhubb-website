#!/usr/local/bin/php -q
<?php
/**
 * cPanel pipe for bookings@boxhubblondon.com (the mailbox keeps its own copy).
 * The command line PHP on this server has no database drivers, so this only queues the raw email
 * in ~/boxhubb-crm/inbox/ and wakes crm/inbox.php, which saves it on the right lead (see inbound_lib.php).
 * It always exits 0 and prints nothing, so the sender never gets a bounce.
 */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
error_reporting(0);
$data = dirname(__DIR__, 3) . '/boxhubb-crm';
$raw = stream_get_contents(STDIN, 15 * 1024 * 1024);
if (!$raw) exit(0);
if (!is_dir("$data/inbox")) @mkdir("$data/inbox", 0700, true);
$file = "$data/inbox/" . sprintf('%.6f', microtime(true)) . '-' . bin2hex(random_bytes(4)) . '.eml';
@file_put_contents($file, $raw);
@chmod($file, 0600);
// Wake the web side now. If this fails, the CRM picks the email up within a minute anyway.
$key = trim((string)@file_get_contents("$data/inbound.key"));
if ($key !== '' && function_exists('shell_exec')) {
  @shell_exec('curl -s -m 25 -o /dev/null -X POST -H ' . escapeshellarg('X-Key: ' . $key) . ' https://boxhubblondon.com/crm/inbox.php > /dev/null 2>&1 &');
}
exit(0);
