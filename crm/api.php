<?php
/** Boxhubb CRM JSON API. Every call except sign in needs a signed in user; every POST needs the CSRF token. */
declare(strict_types=1);
require_once __DIR__ . '/lib/auth.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function out($data, int $code = 200): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function fail(string $msg, int $code = 400): void { out(['ok' => false, 'error' => $msg], $code); }
function body(): array { $d = json_decode(file_get_contents('php://input') ?: '[]', true); return is_array($d) ? $d : []; }
function str($v, int $max = 2000): string { return trim(mb_substr(is_scalar($v) ? (string)$v : '', 0, $max)); }
function date_or_null($v): ?string { $v = str($v, 20); return preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : null; }

$action = $_GET['a'] ?? '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
try {
  crm_session_start();
  if ($post && !crm_check_csrf()) fail('Your session has expired. Please refresh the page.', 419);

  if ($action === 'login' && $post) {
    $b = body();
    [$ok, $msg] = crm_login(str($b['username'] ?? '', 80), (string)($b['password'] ?? ''));
    if (!$ok) fail($msg, 401);
    out(['ok' => true, 'csrf' => $_SESSION['csrf']]);
  }
  if ($action === 'logout' && $post) { crm_logout(); out(['ok' => true]); }

  $me = crm_user();
  if (!$me) fail('Please sign in.', 401);
  $db = crm_db();
  $isAdmin = $me['role'] === 'admin';

  if ($action === 'password' && $post) {
    $b = body();
    $st = $db->prepare('SELECT pass_hash FROM users WHERE id = ?');
    $st->execute([$me['id']]);
    if (!password_verify((string)($b['current'] ?? ''), (string)$st->fetchColumn())) fail('Your current password is not right.');
    $new = (string)($b['new'] ?? '');
    if ($p = crm_password_problem($new)) fail($p);
    if (password_verify($new, CRM_FIRST_ADMIN_HASH)) fail('Please choose a new password, not the temporary one.');
    crm_set_password((int)$me['id'], $new, false);
    out(['ok' => true]);
  }
  if ($me['must_change'] && $action !== 'me') fail('Please set a new password first.', 403);
  if ($me['role'] === 'driver' && !in_array($action, ['me', 'ops_meta', 'jobs', 'job', 'job_status', 'bag_save', 'calendar'], true)) fail('Drivers can only see their own jobs.', 403);
  require __DIR__ . '/lib/ops_api.php'; // Operations actions (returns early when it handles one)

  switch ($action) {
    case 'me':
      out(['ok' => true, 'user' => $me, 'stages' => CRM_STAGES, 'categories' => CRM_CATEGORIES, 'roles' => CRM_ROLES,
        'users' => $db->query('SELECT id, name FROM users WHERE active = 1 ORDER BY name')->fetchAll()]);

    case 'leads':
      $where = []; $args = [];
      if ($q = str($_GET['q'] ?? '', 100)) {
        $like = '%' . $q . '%';
        $digits = preg_replace('/\D/', '', $q);
        if (preg_match('/^bx-?(\d+)$/i', $q, $m)) { $where[] = 'l.id = ?'; $args[] = (int)$m[1] - 1000; }
        else {
          $where[] = "(l.name LIKE ? OR l.email LIKE ? OR l.from_addr LIKE ? OR l.to_addr LIKE ? OR l.service LIKE ?" . (strlen($digits) >= 4 ? " OR replace(replace(l.phone,' ',''),'+','') LIKE ?" : '') . ')';
          array_push($args, $like, $like, $like, $like, $like);
          if (strlen($digits) >= 4) $args[] = '%' . ltrim($digits, '0') . '%';
        }
      }
      if (($stage = $_GET['stage'] ?? '') && isset(CRM_STAGES[$stage])) { $where[] = 'l.stage = ?'; $args[] = $stage; }
      if (($stage ?? '') === 'open') $where[] = "l.stage IN ('new','contacted','quoted')";
      if (($cat = $_GET['cat'] ?? '') && isset(CRM_CATEGORIES[$cat])) { $where[] = 'l.category = ?'; $args[] = $cat; }
      if (!empty($_GET['mine'])) { $where[] = 'l.owner_id = ?'; $args[] = $me['id']; }
      if (!empty($_GET['due'])) { $where[] = "l.follow_up IS NOT NULL AND l.follow_up <= ? AND l.stage IN ('new','contacted','quoted')"; $args[] = gmdate('Y-m-d'); }
      $sql = 'SELECT l.id, l.created_at, l.updated_at, l.source, l.category, l.service, l.stage, l.name, l.phone, l.email, l.from_addr, l.to_addr,
          l.job_date, l.return_date, l.bags, l.value, l.channel, l.owner_id, l.follow_up, u.name AS owner
        FROM leads l LEFT JOIN users u ON u.id = l.owner_id' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY l.created_at DESC LIMIT 1000';
      $st = $db->prepare($sql);
      $st->execute($args);
      out(['ok' => true, 'leads' => $st->fetchAll()]);

    case 'stats':
      // Customer replies queued by the bookings@ pipe are saved here too, in case the pipe could not wake crm/inbox.php.
      try { require_once __DIR__ . '/lib/inbound_lib.php'; inb_process_queue(); } catch (Throwable $e) { error_log('Boxhubb CRM inbound: ' . $e->getMessage()); }
      $today = gmdate('Y-m-d');
      $week = gmdate('Y-m-d', strtotime('-6 days'));
      $month = gmdate('Y-m-01');
      $one = fn($sql, $a = []) => (function () use ($db, $sql, $a) { $s = $db->prepare($sql); $s->execute($a); return $s->fetchColumn(); })();
      $byStage = $db->query('SELECT stage, COUNT(*) n, COALESCE(SUM(value),0) v FROM leads GROUP BY stage')->fetchAll();
      $byCat = $db->query("SELECT category, COUNT(*) n FROM leads WHERE created_at >= '" . gmdate('Y-m-d', strtotime('-29 days')) . "' GROUP BY category")->fetchAll();
      $days = $db->prepare('SELECT substr(created_at,1,10) d, COUNT(*) n FROM leads WHERE created_at >= ? GROUP BY d');
      $days->execute([gmdate('Y-m-d', strtotime('-13 days'))]);
      out(['ok' => true,
        'today' => (int)$one('SELECT COUNT(*) FROM leads WHERE created_at >= ?', [$today]),
        'week' => (int)$one('SELECT COUNT(*) FROM leads WHERE created_at >= ?', [$week]),
        'unanswered' => (int)$one("SELECT COUNT(*) FROM leads WHERE stage = 'new'"),
        'due' => (int)$one("SELECT COUNT(*) FROM leads WHERE follow_up IS NOT NULL AND follow_up <= ? AND stage IN ('new','contacted','quoted')", [$today]),
        'wonMonth' => (int)$one("SELECT COUNT(*) FROM leads WHERE stage = 'won' AND updated_at >= ?", [$month]),
        'wonValueMonth' => (float)$one("SELECT COALESCE(SUM(value),0) FROM leads WHERE stage = 'won' AND updated_at >= ?", [$month]),
        'byStage' => $byStage, 'byCat' => $byCat,
        'byChannel' => $db->query("SELECT COALESCE(channel, source) channel, COUNT(*) n FROM leads WHERE created_at >= '" . gmdate('Y-m-d', strtotime('-29 days')) . "' GROUP BY 1 ORDER BY n DESC LIMIT 8")->fetchAll(), 'days' => $days->fetchAll(),
        'lastReply' => $db->query("SELECT a.id, a.lead_id, l.name FROM activity a JOIN leads l ON l.id = a.lead_id WHERE a.kind = 'email_in' ORDER BY a.id DESC LIMIT 1")->fetch() ?: null,
        'recent' => $db->query("SELECT id, name, service, category, stage, created_at FROM leads ORDER BY created_at DESC LIMIT 6")->fetchAll(),
        'followUps' => (function () use ($db, $today) { $s = $db->prepare("SELECT id, name, service, stage, follow_up FROM leads WHERE follow_up IS NOT NULL AND follow_up <= ? AND stage IN ('new','contacted','quoted') ORDER BY follow_up LIMIT 8"); $s->execute([gmdate('Y-m-d', strtotime('+2 days'))]); return $s->fetchAll(); })(),
      ]);

    case 'lead':
      $id = (int)($_GET['id'] ?? 0);
      $st = $db->prepare('SELECT l.*, u.name AS owner FROM leads l LEFT JOIN users u ON u.id = l.owner_id WHERE l.id = ?');
      $st->execute([$id]);
      $lead = $st->fetch();
      if (!$lead) fail('This lead was not found.', 404);
      $lead['details'] = $lead['details'] ? json_decode($lead['details'], true) : null;
      $act = $db->prepare('SELECT a.id, a.created_at, a.kind, a.body, u.name AS user FROM activity a LEFT JOIN users u ON u.id = a.user_id WHERE a.lead_id = ? ORDER BY a.created_at DESC, a.id DESC');
      $act->execute([$id]);
      // Other enquiries from the same person (same phone or email).
      $phone = preg_replace('/\D/', '', (string)$lead['phone']);
      $dup = $db->prepare("SELECT id, name, service, stage, created_at FROM leads WHERE id != ? AND ((email != '' AND email = ? COLLATE NOCASE) OR (? != '' AND replace(replace(replace(phone,' ',''),'+',''),'-','') LIKE ?)) ORDER BY created_at DESC LIMIT 5");
      $dup->execute([$id, (string)$lead['email'], $phone, '%' . substr($phone, -9)]);
      out(['ok' => true, 'lead' => $lead, 'activity' => $act->fetchAll(), 'others' => $dup->fetchAll()]);

    case 'lead_save':
      if (!$post) fail('Method not allowed', 405);
      $b = body();
      $id = (int)($b['id'] ?? 0);
      $fields = [
        'name' => fn($v) => str($v, 120), 'phone' => fn($v) => str($v, 40), 'email' => fn($v) => str($v, 160),
        'category' => fn($v) => isset(CRM_CATEGORIES[$v]) ? $v : 'general', 'service' => fn($v) => str($v, 200),
        'source' => fn($v) => str($v, 80) ?: 'Manual', 'contact_pref' => fn($v) => str($v, 60),
        'from_addr' => fn($v) => str($v, 300), 'to_addr' => fn($v) => str($v, 300),
        'job_date' => 'date_or_null', 'return_date' => 'date_or_null', 'time_slot' => fn($v) => str($v, 60),
        'bags' => fn($v) => ($v === '' || $v === null) ? null : max(0, min(999, (int)$v)),
        'items' => fn($v) => str($v), 'extras' => fn($v) => str($v), 'message' => fn($v) => str($v, 5000),
        'value' => fn($v) => ($v === '' || $v === null) ? null : round(max(0, (float)$v), 2),
        'owner_id' => fn($v) => $v ? (int)$v : null, 'follow_up' => 'date_or_null',
        'stage' => fn($v) => isset(CRM_STAGES[$v]) ? $v : 'new', 'lost_reason' => fn($v) => str($v, 300),
      ];
      $set = [];
      foreach ($fields as $k => $fn) if (array_key_exists($k, $b)) $set[$k] = $fn($b[$k]);
      if (isset($set['owner_id']) && $set['owner_id']) {
        $chk = $db->prepare('SELECT COUNT(*) FROM users WHERE id = ?'); $chk->execute([$set['owner_id']]);
        if (!$chk->fetchColumn()) $set['owner_id'] = null;
      }
      $now = crm_now();
      if (!$id) {
        if (strlen($set['name'] ?? '') < 2) fail('Please enter the customer name.');
        if (($set['phone'] ?? '') === '' && ($set['email'] ?? '') === '') fail('Please enter a phone number or email.');
        $set += ['stage' => 'new', 'category' => 'luggage', 'source' => 'Manual', 'owner_id' => (int)$me['id']];
        $set['created_at'] = $now; $set['updated_at'] = $now;
        $cols = array_keys($set);
        $db->prepare('INSERT INTO leads (' . implode(',', $cols) . ') VALUES (' . implode(',', array_fill(0, count($cols), '?')) . ')')->execute(array_values($set));
        $id = (int)$db->lastInsertId();
        crm_log($id, (int)$me['id'], 'system', 'Lead added by ' . $me['name'] . ' (source: ' . $set['source'] . ').');
        out(['ok' => true, 'id' => $id]);
      }
      $st = $db->prepare('SELECT * FROM leads WHERE id = ?'); $st->execute([$id]);
      $old = $st->fetch();
      if (!$old) fail('This lead was not found.', 404);
      if (array_key_exists('name', $set) && strlen($set['name']) < 2) fail('Please enter the customer name.');
      $changes = [];
      foreach ($set as $k => $v) {
        $same = $k === 'value' ? (($old[$k] === null) === ($v === null) && (float)$old[$k] === (float)$v) : (string)$old[$k] === (string)$v;
        if (!$same) $changes[$k] = $v;
      }
      if (!$changes) out(['ok' => true, 'id' => $id]);
      $changes['updated_at'] = $now;
      $db->prepare('UPDATE leads SET ' . implode(', ', array_map(fn($k) => "$k = ?", array_keys($changes))) . ' WHERE id = ?')->execute([...array_values($changes), $id]);
      if (isset($changes['stage'])) crm_log($id, (int)$me['id'], 'stage', 'Moved from ' . CRM_STAGES[$old['stage']] . ' to ' . CRM_STAGES[$changes['stage']] . ($changes['stage'] === 'lost' && !empty($set['lost_reason']) ? ' (' . $set['lost_reason'] . ')' : '') . '.');
      if (array_key_exists('owner_id', $changes)) {
        $n = $db->prepare('SELECT name FROM users WHERE id = ?'); $n->execute([$changes['owner_id'] ?: 0]);
        crm_log($id, (int)$me['id'], 'system', 'Assigned to ' . ($n->fetchColumn() ?: 'nobody') . '.');
      }
      if (array_key_exists('value', $changes)) crm_log($id, (int)$me['id'], 'system', 'Quote value set to ' . ($changes['value'] === null ? 'blank' : '£' . number_format((float)$changes['value'], 2)) . '.');
      if (array_key_exists('follow_up', $changes)) crm_log($id, (int)$me['id'], 'system', $changes['follow_up'] ? 'Follow up set for ' . date('D j M Y', strtotime($changes['follow_up'])) . '.' : 'Follow up cleared.');
      $other = array_diff(array_keys($changes), ['stage', 'owner_id', 'value', 'follow_up', 'updated_at', 'lost_reason']);
      if ($other) crm_log($id, (int)$me['id'], 'system', 'Enquiry details edited.');
      out(['ok' => true, 'id' => $id]);

    case 'note':
      if (!$post) fail('Method not allowed', 405);
      $b = body();
      $id = (int)($b['id'] ?? 0);
      $text = str($b['body'] ?? '', 5000);
      $kind = in_array($b['kind'] ?? '', ['note', 'call', 'whatsapp', 'email'], true) ? $b['kind'] : 'note';
      if ($text === '') fail('Please write a note first.');
      $chk = $db->prepare('SELECT stage FROM leads WHERE id = ?'); $chk->execute([$id]);
      $stage = $chk->fetchColumn();
      if (!$stage) fail('This lead was not found.', 404);
      crm_log($id, (int)$me['id'], $kind, $text);
      // Logging a call, WhatsApp or email on a new lead moves it to Contacted.
      if ($kind !== 'note' && $stage === 'new') {
        $db->prepare("UPDATE leads SET stage = 'contacted', updated_at = ? WHERE id = ?")->execute([crm_now(), $id]);
        crm_log($id, (int)$me['id'], 'stage', 'Moved from New enquiry to Contacted.');
      } else {
        $db->prepare('UPDATE leads SET updated_at = ? WHERE id = ?')->execute([crm_now(), $id]);
      }
      out(['ok' => true]);

    case 'email_preview':
    case 'email_send':
      // Branded email to the customer from bookings@boxhubblondon.com, signed by the signed in user.
      if (!$post) fail('Method not allowed', 405);
      require_once __DIR__ . '/lib/mailer.php';
      $b = body();
      $id = (int)($b['id'] ?? 0);
      $st = $db->prepare('SELECT * FROM leads WHERE id = ?'); $st->execute([$id]);
      $lead = $st->fetch();
      if (!$lead) fail('This lead was not found.', 404);
      $to = str($lead['email'], 160);
      if (!filter_var($to, FILTER_VALIDATE_EMAIL)) fail('This lead has no valid email address. Add one with Edit first.');
      $subject = str(str_replace(["\r", "\n"], ' ', (string)($b['subject'] ?? '')), 200);
      $message = str($b['body'] ?? '', 10000);
      $withSummary = !empty($b['summary']);
      if ($action === 'email_preview') {
        [$html] = crm_mail_build($lead, $me, $subject ?: '(no subject)', $message ?: 'Your message will appear here.', $withSummary);
        out(['ok' => true, 'html' => $html, 'to' => $to, 'from' => CRM_MAIL_NAME . ' <' . CRM_MAIL_FROM . '>']);
      }
      if ($subject === '') fail('Please add a subject.');
      if (mb_strlen($message) < 5) fail('Please write your message first.');
      $sent = $db->prepare("SELECT COUNT(*) FROM activity WHERE user_id = ? AND kind = 'email' AND body LIKE 'Email sent to %' AND created_at >= ?");
      $sent->execute([$me['id'], gmdate('Y-m-d\TH:i:s\Z', time() - 3600)]);
      if ((int)$sent->fetchColumn() >= 40) fail('You have sent 40 emails in the last hour. Please wait a little before sending more.', 429);
      [$html, $text] = crm_mail_build($lead, $me, $subject, $message, $withSummary);
      if (!crm_mail_send($to, (string)$lead['name'], $subject, $html, $text, $id)) fail('The email could not be sent. Please try again, or call the customer.', 502);
      crm_log($id, (int)$me['id'], 'email', "Email sent to $to\nSubject: $subject\n\n$message");
      if ($lead['stage'] === 'new') {
        $db->prepare("UPDATE leads SET stage = 'contacted', updated_at = ? WHERE id = ?")->execute([crm_now(), $id]);
        crm_log($id, (int)$me['id'], 'stage', 'Moved from New enquiry to Contacted.');
      } else {
        $db->prepare('UPDATE leads SET updated_at = ? WHERE id = ?')->execute([crm_now(), $id]);
      }
      out(['ok' => true]);

    case 'lead_delete':
      if (!$post) fail('Method not allowed', 405);
      // Leads can never be deleted (owner's rule, 11 Dec 2026). Mark unwanted leads as Lost instead.
      fail('Leads cannot be deleted. Move the lead to Lost instead.', 403);

    case 'users':
      if (!$isAdmin) fail('Only an admin can manage team logins.', 403);
      out(['ok' => true, 'users' => $db->query('SELECT id, username, name, email, role, active, must_change, created_at, last_login FROM users ORDER BY active DESC, name')->fetchAll()]);

    case 'user_save':
      if (!$post) fail('Method not allowed', 405);
      if (!$isAdmin) fail('Only an admin can manage team logins.', 403);
      $b = body();
      $id = (int)($b['id'] ?? 0);
      $name = str($b['name'] ?? '', 80);
      $username = strtolower(str($b['username'] ?? '', 40));
      $email = str($b['email'] ?? '', 160);
      $role = isset(CRM_ROLES[$b['role'] ?? '']) ? $b['role'] : 'sales';
      $active = !empty($b['active']) ? 1 : 0;
      $pass = (string)($b['password'] ?? '');
      if (strlen($name) < 2) fail('Please enter a name.');
      if (!preg_match('/^[a-z0-9._-]{3,40}$/', $username)) fail('Usernames use 3 to 40 letters, numbers, dots or dashes.');
      if ($pass !== '' && ($p = crm_password_problem($pass))) fail($p);
      if ($id === (int)$me['id'] && (!$active || $role !== 'admin')) fail('You cannot remove your own admin access.');
      $dupe = $db->prepare('SELECT id FROM users WHERE username = ? AND id != ?'); $dupe->execute([$username, $id]);
      if ($dupe->fetchColumn()) fail('That username is already taken.');
      if (!$id) {
        if ($pass === '') fail('Please set a temporary password.');
        $db->prepare('INSERT INTO users (username, name, email, role, pass_hash, must_change, active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?)')
          ->execute([$username, $name, $email, $role, password_hash($pass, PASSWORD_DEFAULT), $active, crm_now()]);
      } else {
        $db->prepare('UPDATE users SET username = ?, name = ?, email = ?, role = ?, active = ? WHERE id = ?')->execute([$username, $name, $email, $role, $active, $id]);
        if ($pass !== '') crm_set_password($id, $pass, $id !== (int)$me['id']);
      }
      out(['ok' => true]);

    case 'export':
      $rows = $db->query('SELECT l.*, u.name AS owner FROM leads l LEFT JOIN users u ON u.id = l.owner_id ORDER BY l.created_at DESC')->fetchAll();
      header('Content-Type: text/csv; charset=utf-8');
      header('Content-Disposition: attachment; filename="boxhubb-leads-' . gmdate('Y-m-d') . '.csv"');
      $fh = fopen('php://output', 'w');
      fwrite($fh, "\xEF\xBB\xBF");
      fputcsv($fh, ['Ref', 'Received', 'Stage', 'Type', 'Service', 'Source', 'Name', 'Phone', 'Email', 'From', 'To', 'Date', 'Return date', 'Bags', 'Items', 'Extras', 'Quote value', 'Owner', 'Follow up', 'Came from', 'Message']);
      $safe = fn($v) => preg_match('/^[=+\-@\t\r]/', (string)$v) ? "'" . $v : $v; // stop spreadsheet formula injection
      foreach ($rows as $r) fputcsv($fh, array_map($safe, [crm_ref((int)$r['id']), $r['created_at'], CRM_STAGES[$r['stage']] ?? $r['stage'], CRM_CATEGORIES[$r['category']] ?? $r['category'], $r['service'], $r['source'], $r['name'], $r['phone'], $r['email'], $r['from_addr'], $r['to_addr'], $r['job_date'], $r['return_date'], $r['bags'], $r['items'], $r['extras'], $r['value'], $r['owner'], $r['follow_up'], $r['channel'], $r['message']]));
      exit;
  }
  fail('Unknown action', 404);
} catch (Throwable $e) {
  error_log('Boxhubb CRM: ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
  fail('Something went wrong. Please try again.', 500);
}
