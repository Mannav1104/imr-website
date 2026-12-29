<?php
declare(strict_types=1);

/**
 * IMR (Industrial Minerals & Refractories) — Quote & Contact Endpoint
 * Hostinger Business (PHP 8+) · SMTP Email + Fail-Safe Google Sheets Sync
 */

// ============================================================================
// 1. CONFIGURATION
// ============================================================================
const SMTP_HOST = 'smtp.hostinger.com';
const SMTP_PORT = 465; // 465 = SSL (Hostinger default), 587 = STARTTLS
const SMTP_USER = 'hialumina@imrpune.co';
const SMTP_PASS = 'PASTE_YOUR_SMTP_PASSWORD_HERE';
const SALES_TO = 'hialumina@imrpune.co';
const FROM_NAME = 'IMR Pune Website';

const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxNpovxIsvKDr7YEdAm30VNSdBswlcbu2BZ5Bv7ZswutWstJ80BsfIdNpeRwjG_cQAQ/exec';
const GOOGLE_SHEET_SECRET_TOKEN = 'IMR_PUNE_GUJARAT_SYNC_2026';

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 900; // 15 minutes
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'xlsx', 'xls', 'csv', 'jpg', 'jpeg', 'png'];

date_default_timezone_set('Asia/Kolkata');
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

// ============================================================================
// 2. HELPERS
// ============================================================================
function respondJson(int $statusCode, array $payload): never
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function cleanText(mixed $value, int $maxLength = 2000): string
{
    if (!is_string($value)) {
        return '';
    }
    $trimmed = trim(str_replace(["\r\n", "\r"], "\n", $value));
    if (function_exists('mb_substr')) {
        return mb_substr($trimmed, 0, $maxLength, 'UTF-8');
    }
    return substr($trimmed, 0, $maxLength);
}

function cleanHeaderValue(string $value): string
{
    return trim(str_replace(["\r", "\n"], '', $value));
}

function escapeHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function getClientIp(): string
{
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return (string) $_SERVER['HTTP_CF_CONNECTING_IP'];
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', (string) $_SERVER['HTTP_X_FORWARDED_FOR']);
        return trim($parts[0]);
    }
    return (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

function checkRateLimit(string $ip): bool
{
    $dir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'imr_quote_ratelimit';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }

    $file = $dir . DIRECTORY_SEPARATOR . hash('sha256', $ip) . '.json';
    $now = time();
    $timestamps = [];

    if (is_file($file)) {
        $raw = @file_get_contents($file);
        if (is_string($raw)) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $ts) {
                    if (is_int($ts) && ($now - $ts) < RATE_LIMIT_WINDOW_SECONDS) {
                        $timestamps[] = $ts;
                    }
                }
            }
        }
    }

    if (count($timestamps) >= RATE_LIMIT_MAX) {
        return false;
    }

    $timestamps[] = $now;
    @file_put_contents($file, json_encode($timestamps), LOCK_EX);
    return true;
}

function generateRefId(): string
{
    $date = date('Ymd');
    try {
        $rand = str_pad((string) random_int(1000, 9999), 4, '0', STR_PAD_LEFT);
    } catch (Throwable) {
        $rand = str_pad((string) mt_rand(1000, 9999), 4, '0', STR_PAD_LEFT);
    }
    return "IMR-{$date}-{$rand}";
}

// ============================================================================
// 3. NATIVE PHP 8+ SMTP CLIENT (SSL / STARTTLS + MIME ATTACHMENTS)
// ============================================================================
function smtpReadResponse($socket): string
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function smtpCommand($socket, string $command, array $expectedCodes): string
{
    fwrite($socket, $command . "\r\n");
    $resp = smtpReadResponse($socket);
    $code = (int) substr($resp, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException("SMTP error for '{$command}': {$resp}");
    }
    return $resp;
}

function buildMimeMessage(
    string $toEmail,
    string $fromEmail,
    string $fromName,
    string $replyToEmail,
    string $subject,
    string $textBody,
    string $htmlBody,
    ?array $attachment = null
): string {
    $mixedBoundary = 'imr_mixed_' . bin2hex(random_bytes(8));
    $altBoundary = 'imr_alt_' . bin2hex(random_bytes(8));

    $safeFromName = cleanHeaderValue($fromName);
    $safeSubject = '=?UTF-8?B?' . base64_encode(cleanHeaderValue($subject)) . '?=';
    $safeTo = cleanHeaderValue($toEmail);
    $safeFrom = cleanHeaderValue($fromEmail);
    $safeReplyTo = cleanHeaderValue($replyToEmail);

    $headers = [
        "Date: " . date('r'),
        "From: {$safeFromName} <{$safeFrom}>",
        "To: <{$safeTo}>",
        "Reply-To: <{$safeReplyTo}>",
        "Subject: {$safeSubject}",
        "MIME-Version: 1.0",
        "Content-Type: multipart/mixed; boundary=\"{$mixedBoundary}\"",
    ];

    $body = "--{$mixedBoundary}\r\n";
    $body .= "Content-Type: multipart/alternative; boundary=\"{$altBoundary}\"\r\n\r\n";

    $body .= "--{$altBoundary}\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($textBody)) . "\r\n";

    $body .= "--{$altBoundary}\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($htmlBody)) . "\r\n";
    $body .= "--{$altBoundary}--\r\n";

    if ($attachment !== null) {
        $safeFileName = preg_replace('/[^A-Za-z0-9._-]/', '_', $attachment['name']);
        $mimeType = $attachment['mime'] ?: 'application/octet-stream';
        $encodedFile = chunk_split(base64_encode($attachment['content']));

        $body .= "--{$mixedBoundary}\r\n";
        $body .= "Content-Type: {$mimeType}; name=\"{$safeFileName}\"\r\n";
        $body .= "Content-Disposition: attachment; filename=\"{$safeFileName}\"\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $body .= $encodedFile . "\r\n";
    }

    $body .= "--{$mixedBoundary}--\r\n";

    return implode("\r\n", $headers) . "\r\n\r\n" . $body;
}

function sendEmail(
    string $toEmail,
    string $replyToEmail,
    string $subject,
    string $textBody,
    string $htmlBody,
    ?array $attachment = null
): void {
    $rawMessage = buildMimeMessage(
        $toEmail,
        SMTP_USER,
        FROM_NAME,
        $replyToEmail,
        $subject,
        $textBody,
        $htmlBody,
        $attachment
    );

    // Use native PHP mail() fallback only if SMTP password has not been configured yet
    if (SMTP_PASS === '' || SMTP_PASS === 'PASTE_YOUR_SMTP_PASSWORD_HERE') {
        $parts = explode("\r\n\r\n", $rawMessage, 2);
        $headerLines = explode("\r\n", $parts[0]);
        $filteredHeaders = array_filter(
            $headerLines,
            static fn(string $h): bool => !preg_match('/^(To|Subject):/i', $h)
        );
        $ok = @mail($toEmail, cleanHeaderValue($subject), $parts[1] ?? '', implode("\r\n", $filteredHeaders));
        if (!$ok) {
            throw new RuntimeException('Fallback mail() failed. Configure SMTP_PASS in public/quote.php.');
        }
        return;
    }

    $useSsl = (SMTP_PORT === 465);
    $remote = ($useSsl ? 'ssl://' : 'tcp://') . SMTP_HOST . ':' . SMTP_PORT;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $socket = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException("SMTP connection failed ({$errno}): {$errstr}");
    }

    stream_set_timeout($socket, 15);

    try {
        $greeting = smtpReadResponse($socket);
        if ((int) substr($greeting, 0, 3) !== 220) {
            throw new RuntimeException("Unexpected SMTP greeting: {$greeting}");
        }

        $ehloHost = $_SERVER['SERVER_NAME'] ?? 'imrpune.co';
        smtpCommand($socket, "EHLO {$ehloHost}", [250]);

        if (!$useSsl) {
            smtpCommand($socket, 'STARTTLS', [220]);
            $cryptoOk = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if (!$cryptoOk) {
                throw new RuntimeException('Unable to negotiate STARTTLS.');
            }
            smtpCommand($socket, "EHLO {$ehloHost}", [250]);
        }

        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode(SMTP_USER), [334]);
        smtpCommand($socket, base64_encode(SMTP_PASS), [235]);

        smtpCommand($socket, 'MAIL FROM:<' . cleanHeaderValue(SMTP_USER) . '>', [250]);
        smtpCommand($socket, 'RCPT TO:<' . cleanHeaderValue($toEmail) . '>', [250, 251]);
        smtpCommand($socket, 'DATA', [354]);

        // Dot-stuff lines beginning with a period per RFC 5321
        $stuffed = preg_replace('/^\./m', '..', $rawMessage);
        fwrite($socket, $stuffed . "\r\n.\r\n");

        $dataResp = smtpReadResponse($socket);
        if ((int) substr($dataResp, 0, 3) !== 250) {
            throw new RuntimeException("SMTP DATA rejected: {$dataResp}");
        }

        smtpCommand($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
}

// ============================================================================
// 4. FAIL-SAFE GOOGLE SHEETS SYNC (NEVER BLOCKS 200 OK)
// ============================================================================
function syncToGoogleSheet(array $payload): void
{
    try {
        if (
            GOOGLE_SHEET_WEBHOOK_URL === '' ||
            str_contains(GOOGLE_SHEET_WEBHOOK_URL, 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE')
        ) {
            return;
        }

        if (!function_exists('curl_init')) {
            error_log('[IMR Quote] cURL extension is unavailable; skipping Google Sheets sync.');
            return;
        }

        $body = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        if ($body === false) {
            return;
        }

        $ch = curl_init(GOOGLE_SHEET_WEBHOOK_URL);
        if ($ch === false) {
            return;
        }

        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 5,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 5,
        ]);

        $response = curl_exec($ch);
        $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr = curl_error($ch);
        curl_close($ch);

        if ($response === false || $httpCode >= 400) {
            error_log("[IMR Quote] Google Sheets sync warning (HTTP {$httpCode}): {$curlErr}");
        }
    } catch (Throwable $e) {
        error_log('[IMR Quote] Google Sheets sync exception: ' . $e->getMessage());
    }
}

// ============================================================================
// 5. REQUEST HANDLING & VALIDATION
// ============================================================================
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respondJson(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Honeypot check (accept both website_url and legacy website field)
$honeypot = trim((string) ($_POST['website_url'] ?? $_POST['website'] ?? ''));
if ($honeypot !== '') {
    respondJson(200, ['ok' => true, 'refId' => generateRefId()]);
}

$clientIp = getClientIp();
if (!checkRateLimit($clientIp)) {
    respondJson(429, [
        'ok' => false,
        'error' => 'Too many enquiries from your connection. Please wait 15 minutes or call +919890025127.',
    ]);
}

$source = cleanText($_POST['source'] ?? 'quote-page', 40);
$inquiryType = cleanText($_POST['inquiryType'] ?? 'Refractories Quotation', 120);
$name = cleanText($_POST['name'] ?? '', 120);
$company = cleanText($_POST['company'] ?? '', 160);
$email = cleanText($_POST['email'] ?? '', 160);
$phone = cleanText($_POST['phone'] ?? '', 40);
$industry = cleanText($_POST['industry'] ?? '', 140);
$application = cleanText($_POST['application'] ?? '', 200);
$maxTemp = cleanText($_POST['maxTemp'] ?? '', 80);
$quantity = cleanText($_POST['quantity'] ?? '', 120);
$location = cleanText($_POST['location'] ?? '', 160);
$liningScope = cleanText($_POST['liningScope'] ?? '', 160);
$shutdownWindow = cleanText($_POST['shutdownWindow'] ?? '', 160);
$message = cleanText($_POST['message'] ?? ($_POST['notes'] ?? ''), 4000);

if ($name === '' || ($email === '' && $phone === '')) {
    respondJson(422, [
        'ok' => false,
        'error' => 'Please provide your name and either an email address or phone number.',
    ]);
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respondJson(422, [
        'ok' => false,
        'error' => 'Please enter a valid email address.',
    ]);
}

// Parse selected items array
$selectedItems = [];
$rawItems = $_POST['items'] ?? '';
if (is_string($rawItems) && trim($rawItems) !== '') {
    $decodedItems = json_decode($rawItems, true);
    if (is_array($decodedItems)) {
        foreach ($decodedItems as $item) {
            if (is_string($item) && trim($item) !== '') {
                $selectedItems[] = cleanText($item, 200);
            }
        }
    } else {
        $selectedItems[] = cleanText($rawItems, 500);
    }
}
$itemsSummary = count($selectedItems) > 0 ? implode('; ', $selectedItems) : 'None specified';

// Safe attachment handling (<= 10 MB, strict extension allowlist)
$attachmentData = null;
$attachmentName = 'None';

if (isset($_FILES['attachment']) && is_array($_FILES['attachment'])) {
    $uploadError = (int) ($_FILES['attachment']['error'] ?? UPLOAD_ERR_NO_FILE);
    if ($uploadError !== UPLOAD_ERR_NO_FILE) {
        if ($uploadError !== UPLOAD_ERR_OK) {
            respondJson(400, ['ok' => false, 'error' => 'Attachment upload failed. Please try again.']);
        }

        $fileSize = (int) ($_FILES['attachment']['size'] ?? 0);
        if ($fileSize <= 0 || $fileSize > MAX_ATTACHMENT_BYTES) {
            respondJson(413, ['ok' => false, 'error' => 'Attachment must be 10 MB or smaller.']);
        }

        $originalName = basename((string) ($_FILES['attachment']['name'] ?? 'attachment'));
        $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXTENSIONS, true)) {
            respondJson(415, [
                'ok' => false,
                'error' => 'Unsupported file type. Allowed: PDF, DWG, DXF, XLSX, XLS, CSV, JPG, PNG.',
            ]);
        }

        $tmpPath = (string) ($_FILES['attachment']['tmp_name'] ?? '');
        if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
            respondJson(400, ['ok' => false, 'error' => 'Invalid file upload.']);
        }

        $fileBytes = file_get_contents($tmpPath);
        if ($fileBytes === false) {
            respondJson(500, ['ok' => false, 'error' => 'Could not read uploaded file.']);
        }

        $detectedMime = 'application/octet-stream';
        if (function_exists('finfo_open')) {
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            if ($finfo) {
                $m = finfo_file($finfo, $tmpPath);
                if (is_string($m) && $m !== '') {
                    $detectedMime = $m;
                }
                finfo_close($finfo);
            }
        }

        $attachmentName = $originalName;
        $attachmentData = [
            'name' => $originalName,
            'mime' => $detectedMime,
            'content' => $fileBytes,
        ];
    }
}

// Assemble structured Application / Notes summary
$noteParts = [];
if ($inquiryType !== '') {
    $noteParts[] = "Enquiry Type: {$inquiryType}";
}
if ($application !== '') {
    $noteParts[] = "Equipment/Zone: {$application}";
}
if ($maxTemp !== '') {
    $noteParts[] = "Max Temp: {$maxTemp}";
}
if ($quantity !== '') {
    $noteParts[] = "Approx. Qty: {$quantity}";
}
if ($liningScope !== '') {
    $noteParts[] = "Lining Scope: {$liningScope}";
}
if ($shutdownWindow !== '') {
    $noteParts[] = "Shutdown Window: {$shutdownWindow}";
}
if ($location !== '') {
    $noteParts[] = "Location: {$location}";
}
if ($message !== '') {
    $noteParts[] = "Notes: {$message}";
}
$combinedNotes = implode("\n", $noteParts);

$refId = generateRefId();
$timestampIst = date('d-M-Y H:i:s') . ' IST';

// ============================================================================
// 6. SEND SALES EMAIL + BUYER AUTO-ACKNOWLEDGEMENT
// ============================================================================
$salesSubject = "[{$refId}] {$inquiryType} — " . ($company !== '' ? $company : $name);

$salesText = implode("\n", [
    "New Website Enquiry — Industrial Minerals & Refractories (IMR)",
    "Reference ID: {$refId}",
    "Received: {$timestampIst}",
    "Source: {$source}",
    "--------------------------------------------------",
    "Name: {$name}",
    "Company: " . ($company !== '' ? $company : 'N/A'),
    "Email: " . ($email !== '' ? $email : 'N/A'),
    "Phone: " . ($phone !== '' ? $phone : 'N/A'),
    "Industry: " . ($industry !== '' ? $industry : 'N/A'),
    "Selected Grades / Items: {$itemsSummary}",
    "Attachment: {$attachmentName}",
    "--------------------------------------------------",
    "Application / Technical Notes:",
    $combinedNotes !== '' ? $combinedNotes : 'None provided',
]);

$rowsHtml = '';
$emailFields = [
    'Reference ID' => $refId,
    'Received (IST)' => $timestampIst,
    'Enquiry Type' => $inquiryType,
    'Customer Name' => $name,
    'Company' => $company !== '' ? $company : '—',
    'Phone' => $phone !== '' ? $phone : '—',
    'Email' => $email !== '' ? $email : '—',
    'Industry' => $industry !== '' ? $industry : '—',
    'Selected Grades / Items' => $itemsSummary,
    'Attachment' => $attachmentName,
];

foreach ($emailFields as $label => $val) {
    $rowsHtml .= sprintf(
        '<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0B132B;width:190px;vertical-align:top;">%s</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">%s</td></tr>',
        escapeHtml($label),
        nl2br(escapeHtml($val))
    );
}

$salesHtml = '<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#F8FAFC;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">'
    . '<div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;">'
    . '<div style="background:#0B132B;padding:20px 24px;color:#FFFFFF;">'
    . '<div style="font-size:12px;color:#FF9B54;font-weight:700;letter-spacing:0.06em;">IMR PUNE · NEW ENQUIRY</div>'
    . '<h2 style="margin:6px 0 0;font-size:20px;line-height:1.3;">' . escapeHtml($inquiryType) . ' (' . escapeHtml($refId) . ')</h2>'
    . '</div>'
    . '<div style="padding:20px 24px;">'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px;">' . $rowsHtml . '</table>'
    . '<div style="margin-top:18px;padding:14px 16px;background:#FDF4EC;border-left:3px solid #F97316;border-radius:8px;">'
    . '<div style="font-size:12px;font-weight:700;color:#C2410C;margin-bottom:6px;">Application &amp; Technical Notes</div>'
    . '<div style="font-size:14px;line-height:1.6;color:#1E293B;">' . nl2br(escapeHtml($combinedNotes !== '' ? $combinedNotes : 'None provided')) . '</div>'
    . '</div></div></div></body></html>';

try {
    sendEmail(
        SALES_TO,
        $email !== '' ? $email : SALES_TO,
        $salesSubject,
        $salesText,
        $salesHtml,
        $attachmentData
    );
} catch (Throwable $e) {
    error_log('[IMR Quote] Sales email error: ' . $e->getMessage());
    respondJson(500, [
        'ok' => false,
        'error' => 'Unable to send email right now. Please email hialumina@imrpune.co or use WhatsApp.',
    ]);
}

// Buyer Auto-Acknowledgement (best-effort; never fails the request if buyer email bounces)
if ($email !== '') {
    try {
        $ackSubject = "We received your enquiry ({$refId}) — IMR Pune";
        $ackText = implode("\n", [
            "Dear {$name},",
            "",
            "Thank you for contacting Industrial Minerals & Refractories (IMR), Bhosari MIDC, Pune.",
            "Your enquiry has been logged under Reference ID: {$refId}.",
            "",
            "Enquiry Type: {$inquiryType}",
            "Selected Items / Grades: {$itemsSummary}",
            "",
            "Our engineering desk responds within 24 working hours (Monday to Friday, 07:00–16:00 IST).",
            "For urgent furnace shutdown requirements, call +919890025127 / +91-20-27469176.",
            "",
            "Regards,",
            "Engineering & Sales Desk",
            "Industrial Minerals & Refractories",
            "J-222, MIDC, Bhosari, Pune - 411026",
        ]);

        $ackHtml = '<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#F8FAFC;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">'
            . '<div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;">'
            . '<div style="background:#0B132B;padding:20px 24px;color:#FFFFFF;">'
            . '<div style="font-size:12px;color:#FF9B54;font-weight:700;">INDUSTRIAL MINERALS &amp; REFRACTORIES · PUNE</div>'
            . '<h2 style="margin:6px 0 0;font-size:20px;">Enquiry Received — ' . escapeHtml($refId) . '</h2>'
            . '</div>'
            . '<div style="padding:22px 24px;font-size:14.5px;line-height:1.65;color:#334155;">'
            . '<p style="margin-top:0;">Dear <strong>' . escapeHtml($name) . '</strong>,</p>'
            . '<p>Thank you for reaching out to Industrial Minerals &amp; Refractories (IMR). Our Bhosari MIDC engineering desk has received your enquiry under Reference ID <strong>' . escapeHtml($refId) . '</strong> and will respond within 24 working hours (Mon–Fri, 07:00–16:00 IST).</p>'
            . '<div style="padding:12px 16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;font-size:13.5px;">'
            . '<div><strong>Enquiry Type:</strong> ' . escapeHtml($inquiryType) . '</div>'
            . '<div style="margin-top:4px;"><strong>Selected Items:</strong> ' . escapeHtml($itemsSummary) . '</div>'
            . '</div>'
            . '<p style="margin-bottom:0;margin-top:16px;font-size:13px;color:#64748B;">For urgent shutdowns, call <strong>+919890025127</strong> or reply to this email.<br/>J-222, MIDC, Bhosari, Pune - 411026, Maharashtra, India.</p>'
            . '</div></div></body></html>';

        sendEmail($email, SALES_TO, $ackSubject, $ackText, $ackHtml, null);
    } catch (Throwable $e) {
        error_log('[IMR Quote] Buyer acknowledgement warning: ' . $e->getMessage());
    }
}

// ============================================================================
// 7. FAIL-SAFE GOOGLE SHEETS CRM SYNC
// ============================================================================
syncToGoogleSheet([
    'token' => GOOGLE_SHEET_SECRET_TOKEN,
    'refId' => $refId,
    'name' => $name,
    'company' => $company,
    'phone' => $phone,
    'email' => $email,
    'industry' => $industry,
    'items' => $itemsSummary,
    'notes' => $combinedNotes,
    'attachmentName' => $attachmentName,
]);

respondJson(200, [
    'ok' => true,
    'refId' => $refId,
]);