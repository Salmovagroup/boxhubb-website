<?php
/** Wakes the customer reply queue (called by the bookings@ pipe). Needs the private key from ~/boxhubb-crm/inbound.key. */
declare(strict_types=1);
require_once __DIR__ . '/lib/inbound_lib.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
$k = (string)($_SERVER['HTTP_X_KEY'] ?? '');
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || $k === '' || !hash_equals(inb_key(), $k)) { http_response_code(404); exit; }
echo (int)inb_process_queue();
