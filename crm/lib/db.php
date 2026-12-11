<?php
/**
 * Boxhubb CRM: database layer (SQLite, stored outside public_html so it can never be downloaded).
 * Used by the CRM itself and by the website lead handler (api-lead.php).
 */
declare(strict_types=1);

const CRM_STAGES = [
  'new' => 'New enquiry',
  'contacted' => 'Contacted',
  'quoted' => 'Quote sent',
  'won' => 'Booked',
  'lost' => 'Lost',
];
const CRM_CATEGORIES = ['luggage' => 'Luggage storage', 'removals' => 'Removals', 'storage' => 'Storage', 'general' => 'General enquiry'];
const CRM_ROLES = ['admin' => 'Admin', 'sales' => 'Sales and office', 'driver' => 'Driver'];

// First admin login. The password is temporary: the CRM forces a change on first sign in.
const CRM_FIRST_ADMIN_USER = 'admin';
const CRM_FIRST_ADMIN_HASH = '$2y$10$MBOEtAY1FmggEgN3nFWQ8eK4ma3lnSiSs.RwrLQz57WEbOP/R3l9K';

function crm_data_dir(): string {
  // crm/lib -> crm -> public_html -> home folder
  $dir = dirname(__DIR__, 3) . '/boxhubb-crm';
  if (getenv('BOXHUBB_CRM_DATA')) $dir = getenv('BOXHUBB_CRM_DATA');
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  return $dir;
}

function crm_now(): string { return gmdate('Y-m-d\TH:i:s\Z'); }

function crm_db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $file = crm_data_dir() . '/crm.sqlite';
  $pdo = new PDO('sqlite:' . $file, null, null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
  @chmod($file, 0600);
  $pdo->exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;');
  crm_migrate($pdo);
  crm_apply_admin_reset($pdo);
  return $pdo;
}

function crm_migrate(PDO $db): void {
  $v = (int)$db->query('PRAGMA user_version')->fetchColumn();
  if ($v < 1) {
    $db->exec("
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL, email TEXT,
        role TEXT NOT NULL DEFAULT 'sales', pass_hash TEXT NOT NULL, must_change INTEGER NOT NULL DEFAULT 1,
        active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, last_login TEXT);
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
        source TEXT NOT NULL, category TEXT NOT NULL, service TEXT, stage TEXT NOT NULL DEFAULT 'new',
        name TEXT NOT NULL, phone TEXT, email TEXT, contact_pref TEXT,
        from_addr TEXT, to_addr TEXT, job_date TEXT, time_slot TEXT, return_date TEXT,
        bags INTEGER, items TEXT, extras TEXT, message TEXT, details TEXT,
        value REAL, owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL, follow_up TEXT, lost_reason TEXT,
        page TEXT, channel TEXT, emailed INTEGER);
      CREATE INDEX IF NOT EXISTS leads_stage ON leads(stage);
      CREATE INDEX IF NOT EXISTS leads_created ON leads(created_at);
      CREATE TABLE IF NOT EXISTS activity (
        id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE SET NULL, created_at TEXT NOT NULL, kind TEXT NOT NULL, body TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS activity_lead ON activity(lead_id);
      CREATE TABLE IF NOT EXISTS login_attempts (k TEXT NOT NULL, ts INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT);
      PRAGMA user_version = 1;
    ");
  }
  if ($v < 2) {
    $db->exec("
      CREATE TABLE IF NOT EXISTS units (
        id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT, kind TEXT NOT NULL DEFAULT 'shelf',
        capacity INTEGER NOT NULL DEFAULT 20, notes TEXT, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
        lead_id INTEGER REFERENCES leads(id) ON DELETE SET NULL, kind TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'scheduled',
        name TEXT NOT NULL, phone TEXT, email TEXT, service TEXT,
        collect_addr TEXT, collect_date TEXT, collect_time TEXT, deliver_addr TEXT, deliver_date TEXT, deliver_time TEXT,
        bags INTEGER NOT NULL DEFAULT 0, items TEXT, unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
        price REAL, paid TEXT NOT NULL DEFAULT 'unpaid', driver_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        crew TEXT, van TEXT, notes TEXT, eta TEXT, track_token TEXT NOT NULL UNIQUE, created_by INTEGER);
      CREATE INDEX IF NOT EXISTS jobs_collect ON jobs(collect_date);
      CREATE INDEX IF NOT EXISTS jobs_deliver ON jobs(deliver_date);
      CREATE INDEX IF NOT EXISTS jobs_status ON jobs(status);
      CREATE TABLE IF NOT EXISTS bags (
        id INTEGER PRIMARY KEY, job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE, tag TEXT NOT NULL UNIQUE,
        description TEXT, state TEXT NOT NULL DEFAULT 'booked');
      CREATE TABLE IF NOT EXISTS job_events (
        id INTEGER PRIMARY KEY, job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE, user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TEXT NOT NULL, status TEXT, note TEXT, public INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS job_events_job ON job_events(job_id);
      PRAGMA user_version = 2;
    ");
  }
  if (!(int)$db->query('SELECT COUNT(*) FROM users')->fetchColumn()) {
    $st = $db->prepare('INSERT INTO users (username, name, role, pass_hash, must_change, created_at) VALUES (?, ?, ?, ?, 1, ?)');
    $st->execute([CRM_FIRST_ADMIN_USER, 'Admin', 'admin', CRM_FIRST_ADMIN_HASH, crm_now()]);
  }
}

/**
 * Admin password recovery without putting any secret in this public repo: place a bcrypt hash
 * (from password_hash) in ~/boxhubb-crm/admin-reset.hash using cPanel File Manager. On the next
 * request it becomes the admin password, the file is deleted and all admin sessions end.
 */
function crm_apply_admin_reset(PDO $db): void {
  $f = crm_data_dir() . '/admin-reset.hash';
  if (!is_file($f)) return;
  $hash = trim((string)@file_get_contents($f));
  @unlink($f);
  if (!preg_match('/^\$2[aby]\$\d{2}\$[.\/A-Za-z0-9]{53}$/', $hash)) return;
  $db->prepare('UPDATE users SET pass_hash = ?, must_change = 0, active = 1 WHERE username = ?')->execute([$hash, CRM_FIRST_ADMIN_USER]);
}

/** Keeps a daily copy of the database for 14 days. */
function crm_backup(): void {
  $dir = crm_data_dir() . '/backups';
  $today = gmdate('Ymd');
  $target = "$dir/crm-$today.sqlite";
  if (is_file($target)) return;
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  try { crm_db()->exec('VACUUM INTO ' . crm_db()->quote($target)); @chmod($target, 0600); } catch (Throwable $e) { return; }
  $all = glob("$dir/crm-*.sqlite") ?: [];
  sort($all);
  foreach (array_slice($all, 0, max(0, count($all) - 14)) as $old) @unlink($old);
}

function crm_log(int $leadId, ?int $userId, string $kind, string $body): void {
  crm_db()->prepare('INSERT INTO activity (lead_id, user_id, created_at, kind, body) VALUES (?, ?, ?, ?, ?)')
    ->execute([$leadId, $userId, crm_now(), $kind, $body]);
}

function crm_ref(int $id): string { return 'BX-' . (1000 + $id); }

/**
 * Saves a website form submission as a new Sales lead. Returns the lead id.
 * $d is the JSON the quote or contact form posted.
 */
function crm_add_web_lead(array $d, bool $isContact, bool $isChat = false): int {
  $s = function ($v, int $max = 2000): string {
    if (is_array($v)) $v = implode(', ', array_map('strval', $v));
    return trim(mb_substr((string)$v, 0, $max));
  };
  $svc = $s($d['svc'] ?? '');
  $service = $s($d['service'] ?? '', 200);
  if ($isContact) $category = 'general';
  elseif ($svc === 'luggage' || stripos($service, 'luggage') === 0) $category = 'luggage';
  else $category = 'removals';

  // Bag count and item list (the quote form sends items as {"Suitcase": 2, ...}).
  $bags = null;
  $itemsTxt = $s($d['itemsList'] ?? '');
  if (isset($d['items']) && is_array($d['items'])) {
    $n = 0;
    foreach ($d['items'] as $k => $c) $n += max(0, (int)$c);
    if ($category === 'luggage' && $n > 0) $bags = $n;
  }
  $detailKeys = ['opt' => 'Size or option', 'sub' => 'Exact service', 'how' => 'How it should work', 'fromFloor' => 'Floor (from)', 'fromLift' => 'Lift (from)',
    'toFloor' => 'Floor (to)', 'toLift' => 'Lift (to)', 'returnSlot' => 'Return time', 'heavy' => 'Heaviest item', 'other' => 'Other items', 'subject' => 'Subject'];
  $details = [];
  foreach ($detailKeys as $k => $label) {
    $v = $s($d[$k] ?? '');
    if ($v === '' || $v === 'Not needed') continue;
    if ($category !== 'removals' && in_array($k, ['fromFloor', 'toFloor', 'fromLift', 'toLift'], true)) continue;
    $details[$label] = $v;
  }
  $message = $s($d['msg'] ?? ($d['message'] ?? ''), 5000);
  $notes = $s($d['notes'] ?? '', 5000);
  if ($notes !== '') $message = trim($message . ($message ? "\n\n" : '') . $notes);

  $attr = is_array($d['attr'] ?? null) ? $d['attr'] : [];
  if (!empty($attr['landing'])) $details['Landing page'] = $s($attr['landing'], 200);
  if (!empty($attr['referrer'])) $details['Referrer'] = $s($attr['referrer'], 300);
  foreach (['utm_source' => 'UTM source', 'utm_medium' => 'UTM medium', 'utm_campaign' => 'UTM campaign', 'utm_term' => 'UTM keyword'] as $k => $label) {
    if (!empty($attr[$k])) $details[$label] = $s($attr[$k], 200);
  }
  $formName = $isChat ? 'Website chat' : ($isContact ? 'Website contact form' : (($d['form'] ?? '') === 'booking' ? 'Luggage booking form' : 'Website quote form'));

  $now = crm_now();
  $db = crm_db();
  $st = $db->prepare('INSERT INTO leads (created_at, updated_at, source, category, service, stage, name, phone, email, contact_pref,
      from_addr, to_addr, job_date, time_slot, return_date, bags, items, extras, message, details, page, channel)
      VALUES (?, ?, ?, ?, ?, \'new\', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
  $date = fn($v) => preg_match('/^\d{4}-\d{2}-\d{2}$/', $s($v)) ? $s($v) : null;
  $st->execute([
    $now, $now,
    $formName,
    $category,
    $service !== '' ? $service : ($isChat ? 'Website chat' : ($isContact ? 'General enquiry' : 'Removal')),
    $s($d['name'] ?? '', 120), $s($d['phone'] ?? '', 40), $s($d['email'] ?? '', 160), $s($d['contact'] ?? '', 60),
    $s($d['from'] ?? '', 300) ?: null, $s($d['to'] ?? '', 300) ?: null,
    $date($d['date'] ?? ''), $s($d['slot'] ?? '', 60) ?: null, $date($d['returnDate'] ?? ''),
    $bags, $itemsTxt ?: null, $s($d['extras'] ?? '') ?: null, $message ?: null,
    $details ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
    $s($d['page'] ?? '', 200) ?: null,
    crm_channel($attr),
  ]);
  $id = (int)$db->lastInsertId();
  crm_log($id, null, 'system', 'Lead received from the ' . strtolower($formName) . ' (' . crm_channel($attr) . ').');
  return $id;
}

function crm_mark_emailed(int $id, bool $ok): void {
  crm_db()->prepare('UPDATE leads SET emailed = ? WHERE id = ?')->execute([$ok ? 1 : 0, $id]);
  if (!$ok) crm_log($id, null, 'system', 'The email alert for this lead could not be sent. Please contact the customer from here.');
}

/** Turns the visit details the website sends into a simple marketing channel. */
function crm_channel(array $a): string {
  $src = strtolower((string)($a['utm_source'] ?? ''));
  $med = strtolower((string)($a['utm_medium'] ?? ''));
  $ref = strtolower((string)(parse_url((string)($a['referrer'] ?? ''), PHP_URL_HOST) ?: ''));
  if (!empty($a['gclid']) || !empty($a['gbraid']) || !empty($a['wbraid']) || ($src === 'google' && in_array($med, ['cpc', 'ppc', 'paid'], true))) return 'Google Ads';
  if (!empty($a['msclkid'])) return 'Bing Ads';
  if (!empty($a['fbclid']) || in_array($src, ['facebook', 'fb', 'instagram', 'ig', 'meta'], true) || preg_match('/(facebook|instagram)\./', $ref)) return in_array($med, ['cpc', 'paid', 'paid_social'], true) ? 'Facebook Ads' : 'Facebook / Instagram';
  if ($src === 'gbp' || $src === 'google_business' || strpos($ref, 'business.google') !== false) return 'Google Business Profile';
  if ($src !== '') return ucfirst($src) . ($med ? " ($med)" : '');
  if (preg_match('/(^|\.)(google|bing|duckduckgo|yahoo|ecosia)\./', $ref)) return 'Search engine (SEO)';
  if (preg_match('/(chatgpt|openai|perplexity|claude|gemini|copilot)/', $ref)) return 'AI assistant';
  if ($ref !== '') return 'Referral: ' . preg_replace('/^www\./', '', $ref);
  return 'Direct';
}
