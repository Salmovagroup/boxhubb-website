<?php
/** Boxhubb CRM: page shell. The app itself is assets/app.js, talking to api.php. */
declare(strict_types=1);
require_once __DIR__ . '/lib/auth.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
try {
  $user = crm_user();
  $view = !$user ? 'login' : ($user['must_change'] ? 'password' : 'app');
  $csrf = crm_csrf();
} catch (Throwable $e) {
  error_log('Boxhubb CRM: ' . $e->getMessage());
  http_response_code(500);
  echo '<!doctype html><meta charset="utf-8"><title>Boxhubb CRM</title><p style="font-family:sans-serif;padding:40px">The CRM could not open its database. Please contact Salmova Group.</p>';
  exit;
}
$v = @filemtime(__DIR__ . '/assets/app.js') ?: 1;
?><!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="csrf" content="<?= htmlspecialchars($csrf) ?>">
<title>Boxhubb CRM</title>
<link rel="icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="assets/app.css?v=<?= $v ?>">
</head>
<body data-view="<?= $view ?>">
<div id="app" aria-live="polite"></div>
<noscript><p style="padding:40px">Please turn on JavaScript to use the Boxhubb CRM.</p></noscript>
<script src="assets/app.js?v=<?= $v ?>"></script>
</body>
</html>
