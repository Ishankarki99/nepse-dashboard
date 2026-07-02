<?php
require_once '../includes/config.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("
        SELECT 
            trade_date,
            sector_name,
            market_cap,
            change_percent
        FROM sector_performance 
        ORDER BY trade_date DESC, sector_name ASC
    ");
    
    $data = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $data
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error fetching sector performance: ' . $e->getMessage()
    ]);
}
?>