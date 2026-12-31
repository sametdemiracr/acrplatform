<?php
// Teklif formu: PHP mail() ile iletir. Alıcı/gönderen adresini barındırmaya göre düzenleyin.
const ALICI = 'info@rentrise.com.tr';
const GONDEREN = 'web@acrplatform.com'; // Bu kutu barındırma panelinde açılmalı.

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
function bitir($kod, $ok) { http_response_code($kod); echo json_encode(['ok' => $ok]); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') bitir(405, false);
if (!empty($_POST['web_adresi'])) bitir(200, true); // bot tuzağı

function al($k, $n = 200) {
    $v = isset($_POST[$k]) && is_string($_POST[$k]) ? trim($_POST[$k]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $n);
}
if (al('ad') === '' || al('telefon') === '' || al('kvkk') !== '1') bitir(422, false);

$govde = '';
foreach (['ad' => 'Ad soyad', 'firma' => 'Firma', 'telefon' => 'Telefon', 'eposta' => 'E-posta', 'il' => 'İl / ilçe',
          'operator' => 'Operatör', 'baslangic' => 'Başlangıç', 'sure' => 'Süre (gün)', 'makineler' => 'Makineler', 'mesaj' => 'Açıklama'] as $k => $e) {
    $govde .= $e . ': ' . al($k, 2000) . "\n";
}
$basliklar = ['From: ACR Platform <' . GONDEREN . '>', 'Content-Type: text/plain; charset=UTF-8'];
$eposta = filter_var(al('eposta'), FILTER_VALIDATE_EMAIL);
if ($eposta) $basliklar[] = 'Reply-To: ' . $eposta;
$konu = '=?UTF-8?B?' . base64_encode('acrplatform.com kiralama talebi') . '?=';

$ok = mail(ALICI, $konu, $govde, implode("\r\n", $basliklar));
bitir($ok ? 200 : 500, $ok);
