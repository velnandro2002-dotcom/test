<?php
// ГК ГАЗЭКСПЕРТ — обработчик заявок.
// Для смены адреса задайте переменную окружения ORDER_RECIPIENT или измените адрес ниже.
$recipient = getenv('ORDER_RECIPIENT') ?: 'https://formspree.io/f/xrpqwkdp';
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($status, $message) {
    http_response_code($status);
    echo json_encode(['success' => $status >= 200 && $status < 300, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}
function clean_line($value) {
    $value = trim((string)$value);
    return str_replace(["\r", "\n"], ' ', $value);
}
function safe_text($value) {
    return trim(strip_tags((string)$value));
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$isJson = stripos($contentType, 'application/json') !== false;
$attachment = null;

if ($isJson) {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (!is_array($data)) respond(400, 'Не удалось прочитать данные заявки.');
    $type = 'order';
    $name = safe_text($data['name'] ?? '');
    $company = safe_text($data['company'] ?? '');
    $phone = clean_line($data['phone'] ?? '');
    $email = clean_line($data['email'] ?? '');
    $comment = safe_text($data['comment'] ?? '');
    $items = $data['items'] ?? [];
    if (!is_array($items) || count($items) < 1) respond(422, 'Добавьте хотя бы одну позицию в заявку.');
    $itemLines = [];
    foreach ($items as $item) {
        if (!is_array($item)) continue;
        $product = safe_text($item['name'] ?? '');
        $brand = safe_text($item['brand'] ?? '');
        $qty = max(1, min(999, (int)($item['quantity'] ?? 1)));
        if ($product !== '') $itemLines[] = '— ' . $product . ' (' . $brand . '), количество: ' . $qty;
    }
    if (!$itemLines) respond(422, 'В заявке нет корректных позиций.');
} else {
    $type = 'lead';
    $name = safe_text($_POST['name'] ?? '');
    $company = safe_text($_POST['company'] ?? '');
    $phone = clean_line($_POST['phone'] ?? '');
    $email = clean_line($_POST['email'] ?? '');
    $service = safe_text($_POST['service'] ?? '');
    $comment = safe_text($_POST['message'] ?? '');
    $itemLines = [];
    if (!empty($_FILES['brief']) && ($_FILES['brief']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
        $file = $_FILES['brief'];
        if ($file['size'] > 8 * 1024 * 1024) respond(413, 'Файл превышает лимит 8 МБ.');
        $allowed = ['pdf','doc','docx','xls','xlsx','jpg','jpeg','png','zip'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, $allowed, true)) respond(415, 'Недопустимый формат вложения.');
        $attachment = ['name' => basename($file['name']), 'path' => $file['tmp_name'], 'type' => mime_content_type($file['tmp_name']) ?: 'application/octet-stream'];
    }
}

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(422, 'Укажите имя, телефон и корректный e-mail.');
$subject = $type === 'order' ? 'Заявка на оборудование — ГК ГАЗЭКСПЕРТ' : 'Заявка на проект — ГК ГАЗЭКСПЕРТ';
$subjectEncoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$host = preg_replace('/[^a-zA-Z0-9.\-]/', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
$from = 'no-reply@' . ($host ?: 'localhost');
$body = "Новая заявка с сайта ГК ГАЗЭКСПЕРТ\n\n";
$body .= "Тип заявки: " . ($type === 'order' ? 'Запрос на оборудование' : 'Обращение по проекту') . "\n";
$body .= "Имя: $name\nКомпания: " . ($company ?: 'не указана') . "\nТелефон: $phone\nE-mail: $email\n";
if (!empty($service)) $body .= "Направление: $service\n";
$body .= "Комментарий: " . ($comment ?: '—') . "\n\n";
if ($itemLines) $body .= "Состав заявки:\n" . implode("\n", $itemLines) . "\n";
$body .= "\nИсточник: сайт ГК ГАЗЭКСПЕРТ\n";

$headers = [
    'MIME-Version: 1.0',
    'From: ГК ГАЗЭКСПЕРТ <' . $from . '>',
    'Reply-To: ' . $email,
];
if ($attachment) {
    $boundary = '=_GE_' . bin2hex(random_bytes(12));
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
    $message = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n" . $body . "\r\n";
    $fileData = file_get_contents($attachment['path']);
    $encodedFile = chunk_split(base64_encode($fileData));
    $safeName = addcslashes($attachment['name'], '"\\');
    $message .= "--$boundary\r\nContent-Type: {$attachment['type']}; name=\"$safeName\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$safeName\"\r\n\r\n$encodedFile\r\n--$boundary--";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $message = $body;
}

$ok = @mail($recipient, $subjectEncoded, $message, implode("\r\n", $headers));
if (!$ok) respond(503, 'Сервер не смог отправить письмо. Проверьте настройки почты на хостинге или используйте почтовую программу.');
respond(200, 'Заявка отправлена. Спасибо!');
?>
