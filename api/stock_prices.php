<?php
require_once '../includes/config.php';

header('Content-Type: application/json');

try {
    $sql = "
        SELECT 
            c.symbol,
            c.company_name,
            c.sector,
            sp.trade_date,
            sp.open_price,
            sp.high_price,
            sp.low_price,
            sp.close_price,
            sp.total_traded_quantity,
            sp.total_traded_value,
            ROUND(((sp.close_price - sp.previous_close) / sp.previous_close) * 100, 2) AS change_percent
        FROM stock_prices sp
        JOIN companies c ON sp.company_id = c.id
        WHERE 1=1
    ";
    
    $params = [];
    
    // Filter by sector
    if (isset($_GET['sector']) && !empty($_GET['sector'])) {
        $sql .= " AND c.sector = :sector";
        $params[':sector'] = $_GET['sector'];
    }
    
    // Filter by date range (optional)
    if (isset($_GET['start_date']) && !empty($_GET['start_date'])) {
        $sql .= " AND sp.trade_date >= :start_date";
        $params[':start_date'] = $_GET['start_date'];
    }
    
    if (isset($_GET['end_date']) && !empty($_GET['end_date'])) {
        $sql .= " AND sp.trade_date <= :end_date";
        $params[':end_date'] = $_GET['end_date'];
    }
    
    // Filter by specific company (optional)
    if (isset($_GET['symbol']) && !empty($_GET['symbol'])) {
        $sql .= " AND c.symbol = :symbol";
        $params[':symbol'] = $_GET['symbol'];
    }
    
    $sql .= " ORDER BY sp.trade_date DESC, c.symbol ASC";
    
    // Add limit if specified
    if (isset($_GET['limit']) && !empty($_GET['limit'])) {
        $sql .= " LIMIT :limit";
        $params[':limit'] = (int)$_GET['limit'];
    }
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $data = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $data,
        'count' => count($data)
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error fetching stock prices: ' . $e->getMessage()
    ]);
}
?>