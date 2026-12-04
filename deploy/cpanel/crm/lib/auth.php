<?php
/** Boxhubb CRM: sessions, sign in, CSRF and sign in throttling. */
declare(strict_types=1);
require_once __DIR__ . '/db.php';

const CRM_IDLE_SECONDS = 12 * 3600;   // signed out after 12 hours without activity
const CRM_MAX_FAILS_USER = 5;         // per username in 15 minutes
const CRM_MAX_FAILS_IP = 15;          // per IP address in 15 minutes

function crm_session_start(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
  $dir = crm_data_dir() . '/sessions';
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  if (is_dir($dir) && is_writable($dir)) session_save_path($dir);
  ini_set('session.use_strict_mode', '1');
  ini_set('session.use_only_cookies', '1');
  ini_set('session.gc_maxlifetime', (string)CRM_IDLE_SECONDS);
  session_name('bxcrm');
  session_set_cookie_params(['lifetime' => 0, 'path' => '/crm/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
  session_start();
  if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

function crm_csrf(): string { crm_session_start(); return $_SESSION['csrf']; }

function crm_check_csrf(): bool {
  crm_session_start();
  $t = $_SERVER['HTTP_X_CSRF'] ?? '';
  return is_string($t) && $t !== '' && hash_equals($_SESSION['csrf'], $t);
}

/** The signed in user, or null. Also signs out disabled users and idle sessions. */
function crm_user(): ?array {
  static $cache = false;
  if ($cache !== false) return $cache;
  crm_session_start();
  $cache = null;
  $id = $_SESSION['uid'] ?? null;
  if (!$id) return null;
  if (time() - ($_SESSION['seen'] ?? 0) > CRM_IDLE_SECONDS) { crm_logout(); return null; }
  $st = crm_db()->prepare('SELECT id, username, name, email, role, must_change, active, pass_hash FROM users WHERE id = ?');
  $st->execute([$id]);
  $u = $st->fetch();
  // A password change elsewhere ends this session too.
  if (!$u || !$u['active'] || !hash_equals((string)($_SESSION['ph'] ?? ''), substr(hash('sha256', $u['pass_hash']), 0, 16))) { crm_logout(); return null; }
  unset($u['pass_hash']);
  $_SESSION['seen'] = time();
  return $cache = $u;
}

function crm_fail_count(string $k): int {
  $db = crm_db();
  $db->prepare('DELETE FROM login_attempts WHERE ts < ?')->execute([time() - 900]);
  $st = $db->prepare('SELECT COUNT(*) FROM login_attempts WHERE k = ?');
  $st->execute([$k]);
  return (int)$st->fetchColumn();
}

/** Returns [ok, message]. */
function crm_login(string $username, string $password): array {
  crm_session_start();
  $username = trim($username);
  $ipKey = 'ip:' . ($_SERVER['REMOTE_ADDR'] ?? '0');
  $userKey = 'u:' . strtolower($username);
  if (crm_fail_count($ipKey) >= CRM_MAX_FAILS_IP || crm_fail_count($userKey) >= CRM_MAX_FAILS_USER) {
    return [false, 'Too many attempts. Please wait 15 minutes and try again.'];
  }
  $st = crm_db()->prepare('SELECT * FROM users WHERE username = ?');
  $st->execute([$username]);
  $u = $st->fetch();
  // Always run a hash check so a wrong username takes as long as a wrong password.
  $ok = password_verify($password, $u['pass_hash'] ?? '$2y$10$vDYvFbq402CY2ZPR8sBrzeFeW5ZBOG2HBB1Haj3lbICCPGNr8q8lK');
  if (!$u || !$ok || !$u['active']) {
    $ins = crm_db()->prepare('INSERT INTO login_attempts (k, ts) VALUES (?, ?)');
    $ins->execute([$ipKey, time()]);
    $ins->execute([$userKey, time()]);
    usleep(400000);
    return [false, 'That username or password is not right.'];
  }
  if (password_needs_rehash($u['pass_hash'], PASSWORD_DEFAULT)) {
    $u['pass_hash'] = password_hash($password, PASSWORD_DEFAULT);
    crm_db()->prepare('UPDATE users SET pass_hash = ? WHERE id = ?')->execute([$u['pass_hash'], $u['id']]);
  }
  crm_db()->prepare('DELETE FROM login_attempts WHERE k = ?')->execute([$userKey]);
  crm_db()->prepare('UPDATE users SET last_login = ? WHERE id = ?')->execute([crm_now(), $u['id']]);
  session_regenerate_id(true);
  $_SESSION['uid'] = (int)$u['id'];
  $_SESSION['ph'] = substr(hash('sha256', $u['pass_hash']), 0, 16);
  $_SESSION['seen'] = time();
  $_SESSION['csrf'] = bin2hex(random_bytes(32));
  crm_backup();
  return [true, ''];
}

function crm_logout(): void {
  crm_session_start();
  $_SESSION = [];
  session_regenerate_id(true);
  $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

function crm_password_problem(string $p): string {
  if (strlen($p) < 10) return 'Use at least 10 characters.';
  if (!preg_match('/[A-Za-z]/', $p) || !preg_match('/\d/', $p)) return 'Use letters and at least one number.';
  return '';
}

function crm_set_password(int $userId, string $new, bool $mustChange): void {
  $hash = password_hash($new, PASSWORD_DEFAULT);
  crm_db()->prepare('UPDATE users SET pass_hash = ?, must_change = ? WHERE id = ?')->execute([$hash, $mustChange ? 1 : 0, $userId]);
  if (($_SESSION['uid'] ?? 0) === $userId) $_SESSION['ph'] = substr(hash('sha256', $hash), 0, 16);
}
