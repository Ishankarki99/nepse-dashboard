<?php
session_start();

// Database Configuration
$host = "localhost";
$port = "4306";
$dbname = "nepse_dashboard";
$username = "your_db_user";
$password = "your_db_password"; 

// Create PDO Connection
try {
    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8",
        $username,
        $password
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// Helper Functions
function formatNumber($number) {
    if ($number >= 1000000000) {
        return number_format($number / 1000000000, 2) . 'B';
    } elseif ($number >= 1000000) {
        return number_format($number / 1000000, 2) . 'M';
    } elseif ($number >= 1000) {
        return number_format($number / 1000, 2) . 'K';
    }
    return number_format($number, 2);
}

function formatPrice($price) {
    return number_format($price, 2);
}

?>