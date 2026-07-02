<?php
require_once '../includes/config.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("
        SELECT 
            trade_date,
            total_traded_value,
            total_traded_quantity,
            advance,
            decline,
            unchanged,
            nifty_index,
            sensitive_index
        FROM market_summary 
        ORDER BY trade_date DESC
    ");
    
    $data = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $data
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error fetching market summary: ' . $e->getMessage()
    ]);
}
?>