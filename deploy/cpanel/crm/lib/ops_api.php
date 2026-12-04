<?php
/** Operations part of the CRM API. Included by api.php with $action, $post, $me, $db, $isAdmin set. */
declare(strict_types=1);
require_once __DIR__ . '/ops.php';

$isDriver = $me['role'] === 'driver';
$jobCols = 'j.id, j.created_at, j.updated_at, j.lead_id, j.kind, j.status, j.name, j.phone, j.service, j.collect_addr, j.collect_date, j.collect_time,
  j.deliver_addr, j.deliver_date, j.deliver_time, j.bags, j.unit_id, j.price, j.paid, j.driver_id, j.van, j.eta, u.code AS unit, d.name AS driver';
$jobFrom = ' FROM jobs j LEFT JOIN units u ON u.id = j.unit_id LEFT JOIN users d ON d.id = j.driver_id';

/** Loads a job the current user may see, or stops with 404. */
$loadJob = function (int $id) use ($db, $isDriver, $me): array {
  $st = $db->prepare('SELECT j.*, u.code AS unit, u.name AS unit_name, d.name AS driver FROM jobs j LEFT JOIN units u ON u.id = j.unit_id LEFT JOIN users d ON d.id = j.driver_id WHERE j.id = ?');
  $st->execute([$id]);
  $j = $st->fetch();
  if (!$j || ($isDriver && (int)$j['driver_id'] !== (int)$me['id'])) fail('This job was not found.', 404);
  return $j;
};

switch ($action) {
  case 'ops_meta':
    out(['ok' => true, 'kinds' => OPS_KINDS, 'statuses' => OPS_STATUSES, 'active' => OPS_ACTIVE,
      'labels' => ['luggage' => ops_labels('luggage'), 'removal' => ops_labels('removal'), 'storage' => ops_labels('storage')],
      'unitKinds' => OPS_UNIT_KINDS, 'paid' => OPS_PAID,
      'drivers' => $isDriver ? [] : $db->query("SELECT id, name, role FROM users WHERE active = 1 ORDER BY role = 'driver' DESC, name")->fetchAll(),
      'units' => $isDriver ? [] : $db->query('SELECT id, code, name FROM units WHERE active = 1 ORDER BY code')->fetchAll()]);

  case 'jobs':
    $where = []; $args = [];
    if ($isDriver) { $where[] = 'j.driver_id = ?'; $args[] = $me['id']; }
    if (($k = $_GET['kind'] ?? '') && isset(OPS_KINDS[$k])) { $where[] = 'j.kind = ?'; $args[] = $k; }
    $s = $_GET['status'] ?? 'active';
    if ($s === 'active') $where[] = "j.status IN ('" . implode("','", OPS_ACTIVE) . "')";
    elseif (in_array($s, OPS_STATUSES, true)) { $where[] = 'j.status = ?'; $args[] = $s; }
    if ($q = str($_GET['q'] ?? '', 80)) {
      if (preg_match('/^bxj-?(\d+)$/i', $q, $m)) { $where[] = 'j.id = ?'; $args[] = (int)$m[1] - 1000; }
      elseif (preg_match('/^bx-[a-z0-9]{5}$/i', $q)) { $where[] = 'j.id IN (SELECT job_id FROM bags WHERE tag = ? COLLATE NOCASE)'; $args[] = $q; }
      else { $where[] = '(j.name LIKE ? OR j.phone LIKE ? OR j.collect_addr LIKE ? OR j.deliver_addr LIKE ?)'; $l = "%$q%"; array_push($args, $l, $l, $l, $l); }
    }
    if (!empty($_GET['day'])) { $d = date_or_null($_GET['day']); $where[] = '(j.collect_date = ? OR j.deliver_date = ?)'; array_push($args, $d, $d); }
    $st = $db->prepare("SELECT $jobCols$jobFrom" . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY COALESCE(j.collect_date, j.deliver_date, j.created_at) ASC, j.id LIMIT 1000');
    $st->execute($args);
    $rows = $st->fetchAll();
    // Latest update for the tracking board.
    if ($rows) {
      $ids = implode(',', array_map(fn($r) => (int)$r['id'], $rows));
      $last = $db->query("SELECT e.job_id, e.created_at, e.note FROM job_events e WHERE e.id IN (SELECT MAX(id) FROM job_events WHERE job_id IN ($ids) GROUP BY job_id)")->fetchAll();
      $by = []; foreach ($last as $l) $by[$l['job_id']] = $l;
      foreach ($rows as &$r) { $r['last_at'] = $by[$r['id']]['created_at'] ?? null; $r['last_note'] = $by[$r['id']]['note'] ?? null; }
      unset($r);
    }
    out(['ok' => true, 'jobs' => $rows]);

  case 'ops_today':
    $today = date_or_null($_GET['day'] ?? '') ?: gmdate('Y-m-d');
    $one = function ($sql, $a = []) use ($db) { $s = $db->prepare($sql); $s->execute($a); return (int)$s->fetchColumn(); };
    $active = "status IN ('" . implode("','", OPS_ACTIVE) . "')";
    $st = $db->prepare("SELECT $jobCols$jobFrom WHERE (j.collect_date = ? AND j.status IN ('scheduled','to_collect')) OR (j.deliver_date = ? AND j.status IN ('collected','stored','to_deliver')) ORDER BY COALESCE(j.collect_time, j.deliver_time, '')");
    $st->execute([$today, $today]);
    out(['ok' => true, 'day' => $today, 'jobs' => $st->fetchAll(),
      'collections' => $one("SELECT COUNT(*) FROM jobs WHERE collect_date = ? AND status IN ('scheduled','to_collect')", [$today]),
      'deliveries' => $one("SELECT COUNT(*) FROM jobs WHERE deliver_date = ? AND status IN ('collected','stored','to_deliver')", [$today]),
      'onRoad' => $one("SELECT COUNT(*) FROM jobs WHERE status IN ('to_collect','to_deliver')"),
      'bagsStored' => $one("SELECT COALESCE(SUM(bags),0) FROM jobs WHERE status = 'stored'"),
      'unassigned' => $one("SELECT COUNT(*) FROM jobs WHERE driver_id IS NULL AND $active"),
      'overdue' => $one("SELECT COUNT(*) FROM jobs WHERE status = 'stored' AND deliver_date IS NOT NULL AND deliver_date < ?", [$today]),
    ]);

  case 'job':
    $j = $loadJob((int)($_GET['id'] ?? 0));
    $b = $db->prepare('SELECT id, tag, description, state FROM bags WHERE job_id = ? ORDER BY id'); $b->execute([$j['id']]);
    $e = $db->prepare('SELECT e.id, e.created_at, e.status, e.note, e.public, u.name AS user FROM job_events e LEFT JOIN users u ON u.id = e.user_id WHERE e.job_id = ? ORDER BY e.created_at DESC, e.id DESC'); $e->execute([$j['id']]);
    if ($isDriver) unset($j['price'], $j['paid']);
    out(['ok' => true, 'job' => $j, 'bags' => $b->fetchAll(), 'events' => $e->fetchAll()]);

  case 'job_save':
    if (!$post) fail('Method not allowed', 405);
    if ($isDriver) fail('Only the office can create or edit bookings.', 403);
    $b = body();
    $id = (int)($b['id'] ?? 0);
    $f = [
      'kind' => fn($v) => isset(OPS_KINDS[$v]) ? $v : 'luggage', 'name' => fn($v) => str($v, 120), 'phone' => fn($v) => str($v, 40),
      'email' => fn($v) => str($v, 160), 'service' => fn($v) => str($v, 200),
      'collect_addr' => fn($v) => str($v, 300), 'collect_date' => 'date_or_null', 'collect_time' => fn($v) => str($v, 40),
      'deliver_addr' => fn($v) => str($v, 300), 'deliver_date' => 'date_or_null', 'deliver_time' => fn($v) => str($v, 40),
      'bags' => fn($v) => max(0, min(200, (int)$v)), 'items' => fn($v) => str($v), 'notes' => fn($v) => str($v, 5000),
      'unit_id' => fn($v) => $v ? (int)$v : null, 'driver_id' => fn($v) => $v ? (int)$v : null,
      'crew' => fn($v) => str($v, 200), 'van' => fn($v) => str($v, 60),
      'price' => fn($v) => ($v === '' || $v === null) ? null : round(max(0, (float)$v), 2), 'paid' => fn($v) => isset(OPS_PAID[$v]) ? $v : 'unpaid',
    ];
    $set = [];
    foreach ($f as $k => $fn) if (array_key_exists($k, $b)) $set[$k] = $fn($b[$k]);
    foreach (['unit_id' => 'units', 'driver_id' => 'users'] as $k => $t) if (!empty($set[$k])) {
      $c = $db->prepare("SELECT COUNT(*) FROM $t WHERE id = ?"); $c->execute([$set[$k]]); if (!$c->fetchColumn()) $set[$k] = null;
    }
    if (array_key_exists('name', $set) && strlen($set['name']) < 2) fail('Please enter the customer name.');
    $now = crm_now();
    if (!$id) {
      if (empty($set['name'])) fail('Please enter the customer name.');
      if (empty($set['collect_date']) && empty($set['deliver_date'])) fail('Please add a collection or delivery date.');
      $leadId = (int)($b['lead_id'] ?? 0) ?: null;
      if ($leadId) { $c = $db->prepare('SELECT COUNT(*) FROM leads WHERE id = ?'); $c->execute([$leadId]); if (!$c->fetchColumn()) $leadId = null; }
      $set += ['kind' => 'luggage', 'bags' => 0, 'paid' => 'unpaid'];
      $set['lead_id'] = $leadId; $set['created_at'] = $now; $set['updated_at'] = $now; $set['status'] = 'scheduled';
      $set['track_token'] = bin2hex(random_bytes(12)); $set['created_by'] = (int)$me['id'];
      $cols = array_keys($set);
      $db->beginTransaction();
      $db->prepare('INSERT INTO jobs (' . implode(',', $cols) . ') VALUES (' . implode(',', array_fill(0, count($cols), '?')) . ')')->execute(array_values($set));
      $id = (int)$db->lastInsertId();
      ops_sync_bags($db, $id, (int)$set['bags']);
      ops_event($id, (int)$me['id'], 'scheduled', 'Booking confirmed.', true);
      if ($leadId) {
        $l = $db->prepare('SELECT stage FROM leads WHERE id = ?'); $l->execute([$leadId]); $stage = $l->fetchColumn();
        if ($stage !== 'won') {
          $db->prepare("UPDATE leads SET stage = 'won', updated_at = ? WHERE id = ?")->execute([$now, $leadId]);
          crm_log($leadId, (int)$me['id'], 'stage', 'Moved from ' . (CRM_STAGES[$stage] ?? $stage) . ' to Booked.');
        }
        crm_log($leadId, (int)$me['id'], 'system', 'Booking ' . ops_ref($id) . ' created.');
      }
      $db->commit();
      out(['ok' => true, 'id' => $id]);
    }
    $old = $loadJob($id);
    $changes = [];
    foreach ($set as $k => $v) if ((string)$old[$k] !== (string)$v && !($k === 'price' && (float)$old[$k] === (float)$v && ($old[$k] === null) === ($v === null))) $changes[$k] = $v;
    if (!$changes) out(['ok' => true, 'id' => $id]);
    $changes['updated_at'] = $now;
    $db->prepare('UPDATE jobs SET ' . implode(', ', array_map(fn($k) => "$k = ?", array_keys($changes))) . ' WHERE id = ?')->execute([...array_values($changes), $id]);
    if (isset($changes['bags'])) ops_sync_bags($db, $id, (int)$changes['bags']);
    $what = [];
    if (array_key_exists('driver_id', $changes)) { $n = $db->prepare('SELECT name FROM users WHERE id = ?'); $n->execute([$changes['driver_id'] ?: 0]); $what[] = 'driver set to ' . ($n->fetchColumn() ?: 'nobody'); }
    if (array_key_exists('unit_id', $changes)) { $n = $db->prepare('SELECT code FROM units WHERE id = ?'); $n->execute([$changes['unit_id'] ?: 0]); $what[] = 'storage set to ' . ($n->fetchColumn() ?: 'none'); }
    foreach (['collect_date' => 'collection date', 'deliver_date' => 'delivery date', 'collect_time' => 'collection time', 'deliver_time' => 'delivery time'] as $k => $n) if (array_key_exists($k, $changes)) $what[] = "$n changed";
    if (array_key_exists('paid', $changes)) $what[] = 'payment: ' . OPS_PAID[$changes['paid']];
    if (!$what) $what[] = 'booking details edited';
    ops_event($id, (int)$me['id'], null, ucfirst(implode(', ', $what)) . '.', false);
    out(['ok' => true, 'id' => $id]);

  case 'job_status':
    if (!$post) fail('Method not allowed', 405);
    $b = body();
    $j = $loadJob((int)($b['id'] ?? 0));
    $status = $b['status'] ?? '';
    $note = str($b['note'] ?? '', 1000);
    $eta = str($b['eta'] ?? '', 60);
    if ($status !== '' && !in_array($status, OPS_STATUSES, true)) fail('Unknown status.');
    if ($isDriver && $status === 'cancelled') fail('Only the office can cancel a booking.', 403);
    if ($status === '' && $note === '' && $eta === $j['eta']) fail('Choose a status or write an update.');
    $now = crm_now();
    $upd = ['updated_at' => $now];
    if ($status !== '' && $status !== $j['status']) $upd['status'] = $status;
    if (array_key_exists('eta', $b)) $upd['eta'] = $eta ?: null;
    $db->prepare('UPDATE jobs SET ' . implode(', ', array_map(fn($k) => "$k = ?", array_keys($upd))) . ' WHERE id = ?')->execute([...array_values($upd), $j['id']]);
    if (isset($upd['status'])) {
      $map = ['collected' => 'in', 'stored' => 'in', 'to_deliver' => 'out', 'completed' => 'out', 'cancelled' => 'booked', 'scheduled' => 'booked', 'to_collect' => 'booked'];
      $db->prepare('UPDATE bags SET state = ? WHERE job_id = ?')->execute([$map[$status], $j['id']]);
    }
    $public = !empty($b['public']) || isset($upd['status']);
    $label = isset($upd['status']) ? ops_labels($j['kind'])[$status] : null;
    $parts = [];
    if ($label) $parts[] = $label . '.';
    if ($note !== '') $parts[] = preg_match('/[.!?]$/', $note) ? $note : $note . '.';
    if ($eta && $eta !== $j['eta']) $parts[] = 'Expected: ' . $eta . '.';
    ops_event((int)$j['id'], (int)$me['id'], $upd['status'] ?? null, implode(' ', $parts), $public);
    out(['ok' => true]);

  case 'bag_save':
    if (!$post) fail('Method not allowed', 405);
    $b = body();
    $st = $db->prepare('SELECT job_id FROM bags WHERE id = ?'); $st->execute([(int)($b['id'] ?? 0)]);
    $jobId = (int)$st->fetchColumn();
    if (!$jobId) fail('Bag not found.', 404);
    $loadJob($jobId);
    $db->prepare('UPDATE bags SET description = ? WHERE id = ?')->execute([str($b['description'] ?? '', 200), (int)$b['id']]);
    out(['ok' => true]);

  case 'job_delete':
    if (!$post) fail('Method not allowed', 405);
    if (!$isAdmin) fail('Only an admin can delete bookings.', 403);
    $db->prepare('DELETE FROM jobs WHERE id = ?')->execute([(int)(body()['id'] ?? 0)]);
    out(['ok' => true]);

  case 'calendar':
    $m = preg_match('/^\d{4}-\d{2}$/', $_GET['month'] ?? '') ? $_GET['month'] : gmdate('Y-m');
    $from = date('Y-m-d', strtotime("$m-01 -7 days")); $to = date('Y-m-d', strtotime("$m-01 +38 days"));
    $where = "((j.collect_date BETWEEN ? AND ?) OR (j.deliver_date BETWEEN ? AND ?)) AND j.status != 'cancelled'";
    $args = [$from, $to, $from, $to];
    if ($isDriver) { $where .= ' AND j.driver_id = ?'; $args[] = $me['id']; }
    $st = $db->prepare("SELECT $jobCols$jobFrom WHERE $where");
    $st->execute($args);
    out(['ok' => true, 'month' => $m, 'jobs' => $st->fetchAll()]);

  case 'units':
    if ($isDriver) fail('Not available for drivers.', 403);
    $units = $db->query("SELECT u.*, COALESCE((SELECT SUM(bags) FROM jobs j WHERE j.unit_id = u.id AND j.status IN ('collected','stored','to_deliver')),0) AS used,
      (SELECT COUNT(*) FROM jobs j WHERE j.unit_id = u.id AND j.status IN ('collected','stored','to_deliver')) AS jobs FROM units u ORDER BY u.active DESC, u.code")->fetchAll();
    $contents = $db->query("SELECT j.id, j.unit_id, j.name, j.bags, j.deliver_date, j.status, j.kind FROM jobs j WHERE j.unit_id IS NOT NULL AND j.status IN ('collected','stored','to_deliver') ORDER BY j.deliver_date")->fetchAll();
    $unplaced = $db->query("SELECT j.id, j.name, j.bags, j.deliver_date, j.status, j.kind FROM jobs j WHERE j.unit_id IS NULL AND j.status IN ('collected','stored') ORDER BY j.deliver_date")->fetchAll();
    out(['ok' => true, 'units' => $units, 'contents' => $contents, 'unplaced' => $unplaced]);

  case 'unit_save':
    if (!$post) fail('Method not allowed', 405);
    if ($isDriver) fail('Not available for drivers.', 403);
    $b = body();
    $id = (int)($b['id'] ?? 0);
    $code = strtoupper(str($b['code'] ?? '', 20));
    if (!preg_match('/^[A-Z0-9][A-Z0-9 ._-]{0,19}$/', $code)) fail('Use a short code such as A1 or SHELF-3.');
    $d = $db->prepare('SELECT id FROM units WHERE code = ? AND id != ?'); $d->execute([$code, $id]);
    if ($d->fetchColumn()) fail('That code is already used.');
    $vals = [$code, str($b['name'] ?? '', 80), isset(OPS_UNIT_KINDS[$b['kind'] ?? '']) ? $b['kind'] : 'shelf', max(1, min(10000, (int)($b['capacity'] ?? 20))), str($b['notes'] ?? '', 500), empty($b['active']) ? 0 : 1];
    if ($id) $db->prepare('UPDATE units SET code = ?, name = ?, kind = ?, capacity = ?, notes = ?, active = ? WHERE id = ?')->execute([...$vals, $id]);
    else $db->prepare('INSERT INTO units (code, name, kind, capacity, notes, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')->execute([...$vals, crm_now()]);
    out(['ok' => true]);
}
