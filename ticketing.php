<?php

header("Content-Type: text/html; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
use PHPMailer\PHPMailer\PHPMailer;

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$token = $_SERVER['HTTP_AUTHORIZATION'];

if (!$token) {
    header('HTTP/1.1 401 Unauthorized');
    echo json_encode(['error' => 'Token manquant']);
    exit();
}

if ($token !== "VBnAzKpOLlf5DZSNpNuXJmvg5") {
    header('HTTP/1.1 403 Forbidden');
    echo json_encode(['error' => 'Token invalide']);
    exit();
}


if(isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $database = new mysqli("192.168.56.56", "homestead", "secret", "TP_ticketing");
    mysqli_set_charset($database, 'utf8mb4');

    $stmt = $database->prepare("INSERT INTO demande (sujet, nom, email, commune, departement, region, message)
    VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $_POST['sujet'],$_POST['nom'],$_POST['email'],$_POST['commune'],$_POST['departement'],$_POST['region'],$_POST['message']);

    if($stmt->execute()) {
        echo json_encode(['success' => true]);
        require_once 'vendor/autoload.php';

        $mailer = new PHPMailer();
        $mailer->CharSet = 'UTF-8';
        $mailer->Encoding = 'base64';

        $mailer->Host = '192.168.56.56';
        $mailer->Port = 1025;
        $mailer->SMTPAuth = false;
        $mailer->SMTPSecure = '';

        $mailer->setFrom($_POST['email'], $_POST['nom']);
        $mailer->addAddress('noreply@demande.fr');

        $mailer->Subject = $_POST['sujet'];
        $mailer->Body = $_POST['nom'] . ', en provenance de ' . $_POST['commune'] . ' dans le/la/l\' ' . $_POST['departement'] . ' (' . $_POST['region'] . ') vous a écrit ce message : ' . $_POST['message'];

        $mailer->send();
        } else {
        echo json_encode(['success' => false]);
    }

    

} else if(isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'GET') {
    $database = new mysqli("192.168.56.56", "homestead", "secret", "TP_ticketing");
    mysqli_set_charset($database, 'utf8mb4');

    $listeDemandes = $database->execute_query("SELECT * FROM demande")->fetch_all(MYSQLI_ASSOC);
    echo json_encode($listeDemandes);
}