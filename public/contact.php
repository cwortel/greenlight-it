<?php
declare(strict_types=1);

// Contact form handler. Configure recipients here.
const TO = 'info@greenlight-it.nl';
const CC = 'wortelc@gmail.com';
const FROM = 'noreply@greenlight-it.nl'; // must be an address on your own domain (SPF)
const MIN_SECONDS = 3;      // humans need a few seconds to fill the form
const MAX_PER_HOUR = 5;     // per IP

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function done(int $code, bool $ok): never {
    http_response_code($code);
    echo json_encode(['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    done(405, false);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    done(403, false);
}

// Honeypot and timing: pretend success so bots learn nothing.
$started = (int)($_POST['t'] ?? 0);
if (($_POST['website'] ?? '') !== '' || $started === 0 || time() - $started < MIN_SECONDS) {
    done(200, true);
}

// Simple per-IP rate limit stored in the system temp dir.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = sys_get_temp_dir() . '/gl_contact_' . hash('sha256', $ip);
$hits = array_filter(
    is_file($file) ? array_map('intval', file($file, FILE_IGNORE_NEW_LINES) ?: []) : [],
    fn(int $ts) => $ts > time() - 3600
);
if (count($hits) >= MAX_PER_HOUR) {
    done(429, false);
}

function clean(string $key, int $max, bool $singleLine = true): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = mb_substr($v, 0, $max);
    return $singleLine ? preg_replace('/[\r\n\t]+/', ' ', $v) : str_replace("\0", '', $v);
}

$name = clean('name', 100);
$email = clean('email', 200);
$phone = clean('phone', 40);
$subject = clean('subject', 150);
$message = clean('message', 5000, false);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    done(422, false);
}

$hits[] = time();
file_put_contents($file, implode("\n", $hits), LOCK_EX);

$subjectLine = '[greenlight-it.nl] ' . ($subject !== '' ? $subject : 'Contact form') . ' - ' . $name;
$body = "Name: $name\nEmail: $email\nPhone: $phone\n\n$message\n\n-- \nSent from the contact form on greenlight-it.nl\n";
$headers = [
    'From' => FROM,
    'Reply-To' => $email,
    'Cc' => CC,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
];

$sent = mail(
    TO,
    '=?UTF-8?B?' . base64_encode($subjectLine) . '?=',
    $body,
    $headers
);

done($sent ? 200 : 500, $sent);
