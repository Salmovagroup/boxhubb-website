<?php
/** Boxhubb CRM Operations: bookings (luggage, removals, storage), bag tags, storage units and live tracking. */
declare(strict_types=1);
require_once __DIR__ . '/db.php';

const OPS_KINDS = ['luggage' => 'Luggage booking', 'removal' => 'Removal job', 'storage' => 'Storage job'];
// Status flow shared by every job. Labels change with the kind of job (see ops_status_label).
const OPS_STATUSES = ['scheduled', 'to_collect', 'collected', 'stored', 'to_deliver', 'completed', 'cancelled'];
const OPS_ACTIVE = ['scheduled', 'to_collect', 'collected', 'stored', 'to_deliver'];
const OPS_UNIT_KINDS = ['shelf' => 'Shelf', 'locker' => 'Locker', 'cage' => 'Cage', 'room' => 'Room or unit', 'container' => 'Container'];
const OPS_PAID = ['unpaid' => 'Not paid', 'deposit' => 'Deposit paid', 'paid' => 'Paid in full'];

function ops_labels(string $kind): array {
  if ($kind === 'removal') return [
    'scheduled' => 'Booked', 'to_collect' => 'On the way', 'collected' => 'Loaded', 'stored' => 'In storage',
    'to_deliver' => 'On the way to new home', 'completed' => 'Completed', 'cancelled' => 'Cancelled'];
  return [
    'scheduled' => 'Booked', 'to_collect' => 'Driver on the way to collect', 'collected' => 'Collected',
    'stored' => 'In storage', 'to_deliver' => 'Out for delivery', 'completed' => 'Delivered', 'cancelled' => 'Cancelled'];
}

function ops_ref(int $id): string { return 'BXJ-' . (1000 + $id); }

/** A short, readable, unique bag tag such as BX-7K3QF. */
function ops_new_tag(PDO $db): string {
  $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  do {
    $t = 'BX-';
    for ($i = 0; $i < 5; $i++) $t .= $chars[random_int(0, strlen($chars) - 1)];
    $st = $db->prepare('SELECT 1 FROM bags WHERE tag = ?');
    $st->execute([$t]);
  } while ($st->fetchColumn());
  return $t;
}

/** Makes the job have exactly $n bag tags: adds new tags, or removes the newest unused ones. */
function ops_sync_bags(PDO $db, int $jobId, int $n): void {
  $st = $db->prepare('SELECT id FROM bags WHERE job_id = ? ORDER BY id');
  $st->execute([$jobId]);
  $ids = $st->fetchAll(PDO::FETCH_COLUMN);
  $have = count($ids);
  if ($n > $have) {
    $ins = $db->prepare('INSERT INTO bags (job_id, tag) VALUES (?, ?)');
    for ($i = $have; $i < $n; $i++) $ins->execute([$jobId, ops_new_tag($db)]);
  } elseif ($n < $have) {
    $del = $db->prepare('DELETE FROM bags WHERE id = ?');
    foreach (array_slice(array_reverse($ids), 0, $have - $n) as $id) $del->execute([$id]);
  }
}

function ops_event(int $jobId, ?int $userId, ?string $status, string $note, bool $public): void {
  crm_db()->prepare('INSERT INTO job_events (job_id, user_id, created_at, status, note, public) VALUES (?, ?, ?, ?, ?, ?)')
    ->execute([$jobId, $userId, crm_now(), $status, $note, $public ? 1 : 0]);
}
