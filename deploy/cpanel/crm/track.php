<?php
/** Public tracking page for a Boxhubb booking. The link holds a long random token, so it cannot be guessed. */
declare(strict_types=1);
require_once __DIR__ . '/lib/ops.php';
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
const PHONE = '07909 930555';
const WHATSAPP = 'https://wa.me/447424038141';
$t = $_GET['t'] ?? '';
$job = null; $events = [];
if (is_string($t) && preg_match('/^[a-f0-9]{24}$/', $t)) {
  try {
    $st = crm_db()->prepare('SELECT id, kind, status, name, service, collect_date, collect_time, deliver_date, deliver_time, bags, eta, updated_at FROM jobs WHERE track_token = ?');
    $st->execute([$t]);
    $job = $st->fetch() ?: null;
    if ($job) {
      $e = crm_db()->prepare('SELECT created_at, status, note FROM job_events WHERE job_id = ? AND public = 1 ORDER BY created_at DESC, id DESC');
      $e->execute([$job['id']]);
      $events = $e->fetchAll();
    }
  } catch (Throwable $e) { error_log('Boxhubb tracking: ' . $e->getMessage()); }
}
$esc = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
$fmtD = fn($d) => $d ? date('l j F Y', strtotime($d)) : '';
$fmtT = function ($iso) { $d = new DateTime($iso); $d->setTimezone(new DateTimeZone('Europe/London')); return $d->format('D j M, H:i'); };
if (!$job) http_response_code(404);
$labels = $job ? ops_labels($job['kind']) : [];
$steps = $job ? ($job['kind'] === 'removal' ? ['scheduled', 'to_collect', 'collected', 'to_deliver', 'completed'] : ['scheduled', 'to_collect', 'collected', 'stored', 'to_deliver', 'completed']) : [];
if ($job && $job['kind'] === 'removal' && $job['status'] === 'stored') $steps = ['scheduled', 'to_collect', 'collected', 'stored', 'to_deliver', 'completed'];
$cur = $job ? array_search($job['status'], $steps, true) : false;
?><!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>Track your booking | Boxhubb London</title><link rel="icon" href="/icon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="assets/track.css?v=<?= @filemtime(__DIR__ . '/assets/track.css') ?: 1 ?>">
<?php if ($job && in_array($job['status'], OPS_ACTIVE, true)): ?><meta http-equiv="refresh" content="60"><?php endif; ?>
</head><body>
<header><a href="/"><img src="/images/boxhubb-logo-white.png" alt="Boxhubb London" width="150"></a></header>
<main>
<?php if (!$job): ?>
  <section class="card"><h1>We could not find that booking</h1><p>Please check the link we sent you, or contact us and we will help straight away.</p>
  <p class="acts"><a class="btn wa" href="<?= WHATSAPP ?>">WhatsApp us</a><a class="btn" href="tel:<?= str_replace(' ', '', PHONE) ?>">Call <?= PHONE ?></a></p></section>
<?php else: $first = explode(' ', trim($job['name']))[0]; ?>
  <section class="card hero">
    <p class="ref"><?= $esc(ops_ref((int)$job['id'])) ?> · <?= $esc($job['service'] ?: OPS_KINDS[$job['kind']]) ?></p>
    <h1><?= $job['status'] === 'cancelled' ? 'This booking was cancelled' : $esc($labels[$job['status']]) ?></h1>
    <p>Hello <?= $esc($first) ?>, this page shows the latest on your booking<?= in_array($job['status'], OPS_ACTIVE, true) ? ' and updates by itself' : '' ?>.</p>
    <?php if ($job['eta'] && in_array($job['status'], ['to_collect', 'to_deliver'], true)): ?><p class="eta">Expected: <b><?= $esc($job['eta']) ?></b></p><?php endif; ?>
  </section>
  <?php if ($job['status'] !== 'cancelled'): ?>
  <section class="card"><ol class="steps">
    <?php foreach ($steps as $i => $s): $state = $cur === false ? '' : ($i < $cur ? 'done' : ($i === $cur ? 'now' : '')); ?>
      <li class="<?= $state ?>"><span></span><?= $esc($labels[$s]) ?></li>
    <?php endforeach; ?>
  </ol></section>
  <?php endif; ?>
  <section class="card"><dl>
    <?php if ($job['collect_date']): ?><dt><?= $job['kind'] === 'removal' ? 'Moving day' : 'Collection' ?></dt><dd><?= $esc($fmtD($job['collect_date'])) ?><?= $job['collect_time'] ? ', ' . $esc($job['collect_time']) : '' ?></dd><?php endif; ?>
    <?php if ($job['deliver_date']): ?><dt><?= $job['kind'] === 'removal' ? 'Delivery' : 'Delivery or return' ?></dt><dd><?= $esc($fmtD($job['deliver_date'])) ?><?= $job['deliver_time'] ? ', ' . $esc($job['deliver_time']) : '' ?></dd><?php endif; ?>
    <?php if ($job['bags']): ?><dt>Bags</dt><dd><?= (int)$job['bags'] ?></dd><?php endif; ?>
  </dl></section>
  <?php if ($events): ?><section class="card"><h2>Updates</h2><ul class="log">
    <?php foreach ($events as $e): ?><li><b><?= $esc($e['note']) ?></b><small><?= $esc($fmtT($e['created_at'])) ?></small></li><?php endforeach; ?>
  </ul></section><?php endif; ?>
  <section class="card"><h2>Need anything?</h2><p class="acts"><a class="btn wa" href="<?= WHATSAPP ?>?text=<?= rawurlencode('Hello Boxhubb, about my booking ' . ops_ref((int)$job['id'])) ?>">WhatsApp us</a><a class="btn" href="tel:<?= str_replace(' ', '', PHONE) ?>">Call <?= PHONE ?></a></p></section>
<?php endif; ?>
</main><footer>Boxhubb London · Luggage storage and removals · <a href="/">boxhubblondon.com</a></footer>
</body></html>
