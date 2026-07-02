<?php
require_once 'includes/config.php';
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NEPSE Dashboard - Nepal Stock Exchange Data</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <div class="container">
        <header>
            <h1>📊 NEPSE Dashboard</h1>
            <p class="subtitle">Nepal Stock Exchange Data Analytics Platform</p>
        </header>

        <!-- Market Summary Cards -->
        <div class="market-summary">
            <div class="card">
                <h3>Nifty Index</h3>
                <div class="value" id="nifty-index">--</div>
                <div class="change" id="nifty-change">--</div>
            </div>
            <div class="card">
                <h3>Sensitive Index</h3>
                <div class="value" id="sensitive-index">--</div>
                <div class="change" id="sensitive-change">--</div>
            </div>
            <div class="card">
                <h3>Total Volume</h3>
                <div class="value" id="total-volume">--</div>
                <div class="label">Today's Trading</div>
            </div>
            <div class="card">
                <h3>Total Value</h3>
                <div class="value" id="total-value">--</div>
                <div class="label">Today's Trading</div>
            </div>
        </div>

        <!-- Advance/Decline -->
        <div class="market-status">
            <div class="status-item advance">
                <span class="label">Advance</span>
                <span class="count" id="advance-count">--</span>
            </div>
            <div class="status-item decline">
                <span class="label">Decline</span>
                <span class="count" id="decline-count">--</span>
            </div>
            <div class="status-item unchanged">
                <span class="label">Unchanged</span>
                <span class="count" id="unchanged-count">--</span>
            </div>
        </div>

        <!-- Charts Section -->
        <div class="charts-container">
            <div class="chart-box">
                <h3>Market Index Trend (2024-2025)</h3>
                <canvas id="marketTrendChart"></canvas>
            </div>
            <div class="chart-box">
                <h3>Sector Performance</h3>
                <canvas id="sectorChart"></canvas>
            </div>
        </div>

        <!-- Stock Prices Table -->
        <div class="table-section">
            <h2>📈 Latest Stock Prices</h2>
            <div class="filter-controls">
                <select id="sector-filter">
                    <option value="">All Sectors</option>
                    <option value="Banking">Banking</option>
                    <option value="Hydropower">Hydropower</option>
                    <option value="Telecom">Telecom</option>
                </select>
                <select id="year-filter">
                    <option value="">All Years</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                </select>
                <!-- Search box will be added dynamically by JavaScript -->
            </div>
            <div class="table-responsive">
                <table id="stock-table">
                    <thead>
                        <tr>
                            <th>Symbol</th>
                            <th>Company Name</th>
                            <th>Sector</th>
                            <th>Date</th>
                            <th>Open Price</th>
                            <th>High Price</th>
                            <th>Low Price</th>
                            <th>Close Price</th>
                            <th>Change %</th>
                            <th>Volume</th>
                        </tr>
                    </thead>
                    <tbody id="stock-table-body">
                        <tr>
                            <td colspan="10" class="loading">Loading data...</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Top Gainers Section -->
        <div class="top-gainers">
            <h2>🔥 Top Gainers</h2>
            <div id="top-gainers-list">
                <p class="loading">Loading top gainers...</p>
            </div>
        </div>

        <!-- Footer -->
        <footer>
            <p>NEPSE Dashboard | Built with PHP, MySQL & Chart.js | Data for Portfolio 2024-2025</p>
            <p class="sql-info">Database: nepse_dashboard | Tables: companies, stock_prices, market_summary, sector_performance</p>
        </footer>
    </div>

    <script src="assets/js/dashboard.js"></script>
</body>
</html>