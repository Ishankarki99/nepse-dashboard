<?php
require_once '../includes/config.php';

header('Content-Type: application/json');

try {
    // Get the most recent trade_date from the database
    $stmt = $pdo->query("SELECT MAX(trade_date) as latest_date FROM stock_prices");
    $result = $stmt->fetch();
    $latest_date = $result['latest_date'];
    
    // If no data exists, return empty result
    if (!$latest_date) {
        echo json_encode([
            'success' => true,
            'data' => [],
            'message' => 'No stock data available'
        ]);
        exit;
    }
    
    // Get top gainers from the most recent 30 days of available data
    $stmt = $pdo->prepare("
        SELECT 
            c.symbol,
            c.company_name,
            sp.trade_date,
            sp.close_price,
            ROUND(((sp.close_price - sp.previous_close) / sp.previous_close) * 100, 2) AS gain_percent
        FROM stock_prices sp
        JOIN companies c ON sp.company_id = c.id
        WHERE sp.trade_date >= DATE_SUB(:latest_date, INTERVAL 30 DAY)
        ORDER BY gain_percent DESC
        LIMIT 10
    ");
    
    $stmt->execute([':latest_date' => $latest_date]);
    $data = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $data,
        'latest_date' => $latest_date
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error fetching top gainers: ' . $e->getMessage()
    ]);
}
?>
