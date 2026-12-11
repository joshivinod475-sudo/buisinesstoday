<?php
// Contact form handler for /contact/. Sends the message to the site's email
// address with the visitor's address as Reply-To, then returns to the form.
// Keep the recipient in sync with `email` in src/site.config.ts.
// Delivered to the site mailbox and, as a backup, to the owner's Gmail.
$to = 'contact@buisinesstoday.com, aman.etherial1995@gmail.com';
$site = 'Buisinesstoday';
$back = '/contact/';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: ' . $back, true, 303); exit; }

$name    = trim((string)($_POST['name'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$trap    = trim((string)($_POST['website'] ?? ''));

// Bots fill the hidden field: pretend it worked.
if ($trap !== '') { header('Location: ' . $back . '?sent=1', true, 303); exit; }

$valid = $name !== '' && mb_strlen($name) <= 100
  && filter_var($email, FILTER_VALIDATE_EMAIL) && mb_strlen($email) <= 200
  && mb_strlen($message) >= 10 && mb_strlen($message) <= 5000
  && substr_count(strtolower($message), 'http') <= 3;
if (!$valid) { header('Location: ' . $back . '?sent=0', true, 303); exit; }

// Strip line breaks from header values so nobody can inject extra headers.
$clean = fn($s) => str_replace(["\r", "\n"], ' ', $s);
$subject = '[' . $site . ' contact] Message from ' . $clean($name);
$body = "Name: " . $clean($name) . "\nEmail: " . $clean($email) . "\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n\n" . $message . "\n";
$headers = [
  'From: ' . $site . ' <noreply@buisinesstoday.com>',
  'Reply-To: ' . $clean($email),
  'Content-Type: text/plain; charset=UTF-8',
];
$ok = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
header('Location: ' . $back . '?sent=' . ($ok ? '1' : '0'), true, 303);
