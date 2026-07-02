-- NEPSE Stock Exchange Database
-- Created for Portfolio Project
-- Database: nepse_dashboard

CREATE DATABASE IF NOT EXISTS nepse_dashboard;
USE nepse_dashboard;

-- Table for Stock Listings
CREATE TABLE IF NOT EXISTS companies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    symbol VARCHAR(20) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100),
    listed_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for Daily Stock Prices
CREATE TABLE IF NOT EXISTS stock_prices (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_id INT,
    trade_date DATE NOT NULL,
    open_price DECIMAL(10,2),
    high_price DECIMAL(10,2),
    low_price DECIMAL(10,2),
    close_price DECIMAL(10,2),
    total_traded_quantity BIGINT,
    total_traded_value DECIMAL(15,2),
    previous_close DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id),
    UNIQUE KEY unique_stock_date (company_id, trade_date)
);

-- Table for Market Summary
CREATE TABLE IF NOT EXISTS market_summary (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trade_date DATE UNIQUE NOT NULL,
    total_traded_value DECIMAL(20,2),
    total_traded_quantity BIGINT,
    advance DECIMAL(10,2),
    decline DECIMAL(10,2),
    unchanged DECIMAL(10,2),
    nifty_index DECIMAL(10,2),
    sensitive_index DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for Sector Performance
CREATE TABLE IF NOT EXISTS sector_performance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trade_date DATE NOT NULL,
    sector_name VARCHAR(100) NOT NULL,
    market_cap DECIMAL(20,2),
    change_percent DECIMAL(5,2),
    FOREIGN KEY (trade_date) REFERENCES market_summary(trade_date)
);

-- Insert Sample Companies
INSERT INTO companies (symbol, company_name, sector, listed_date) VALUES
('NABIL', 'Nabil Bank Limited', 'Banking', '2024-01-15'),
('NTC', 'Nepal Telecom', 'Telecom', '2024-02-20'),
('NMB', 'NMB Bank Limited', 'Banking', '2024-03-10'),
('CHCL', 'Chilime Hydropower', 'Hydropower', '2024-04-05'),
('NICA', 'NIC Asia Bank', 'Banking', '2024-05-12'),
('UPL', 'United Power', 'Hydropower', '2024-06-18'),
('EBL', 'Everest Bank', 'Banking', '2024-07-22'),
('SCB', 'Standard Chartered Bank', 'Banking', '2024-08-30'),
('PRVU', 'Prabhu Bank', 'Banking', '2024-09-14'),
('BOKL', 'Bank of Kathmandu', 'Banking', '2024-10-25'),
('KBL', 'Kumari Bank', 'Banking', '2025-01-08'),
('GBIME', 'GBIME Bank', 'Banking', '2025-02-15'),
('SBL', 'Siddhartha Bank', 'Banking', '2025-03-20'),
('HBL', 'Himalayan Bank', 'Banking', '2025-04-10'),
('LBL', 'Laxmi Bank', 'Banking', '2025-05-05');

-- Insert Sample Market Summary Data for 2024
INSERT INTO market_summary (trade_date, total_traded_value, total_traded_quantity, advance, decline, unchanged, nifty_index, sensitive_index) VALUES
('2024-01-15', 2500000000, 5000000, 150.50, 120.25, 30.25, 2100.50, 1850.75),
('2024-02-20', 2800000000, 5500000, 165.75, 130.50, 35.25, 2150.25, 1900.50),
('2024-03-10', 3200000000, 6200000, 180.25, 140.75, 40.50, 2200.75, 1950.25),
('2024-04-05', 2900000000, 5800000, 170.50, 135.25, 38.75, 2180.50, 1920.75),
('2024-05-12', 3500000000, 7000000, 195.75, 150.50, 45.25, 2250.25, 2000.50),
('2024-06-18', 3100000000, 6500000, 185.25, 145.75, 42.50, 2220.75, 1970.25),
('2024-07-22', 2700000000, 5400000, 160.50, 125.25, 36.75, 2160.50, 1910.75),
('2024-08-30', 3300000000, 6600000, 190.75, 148.50, 43.25, 2230.25, 1980.50),
('2024-09-14', 3000000000, 6000000, 175.25, 138.75, 40.50, 2190.75, 1940.25),
('2024-10-25', 3400000000, 6800000, 192.50, 152.25, 46.75, 2240.50, 2010.75),
('2024-11-30', 3600000000, 7200000, 200.25, 158.50, 48.25, 2260.75, 2030.50),
('2024-12-20', 3800000000, 7500000, 210.50, 165.75, 52.25, 2280.25, 2050.75);

-- Insert Sample Market Summary Data for 2025
INSERT INTO market_summary (trade_date, total_traded_value, total_traded_quantity, advance, decline, unchanged, nifty_index, sensitive_index) VALUES
('2025-01-08', 4000000000, 8000000, 220.75, 172.50, 55.25, 2300.50, 2080.25),
('2025-02-15', 4200000000, 8500000, 230.25, 180.75, 58.50, 2320.75, 2100.50),
('2025-03-20', 3900000000, 7800000, 215.50, 168.25, 53.75, 2290.25, 2070.75),
('2025-04-10', 4100000000, 8200000, 225.75, 175.50, 57.25, 2310.50, 2090.25),
('2025-05-05', 4300000000, 8600000, 235.25, 185.75, 60.50, 2330.75, 2110.50);

-- Insert Sample Sector Performance
INSERT INTO sector_performance (trade_date, sector_name, market_cap, change_percent) VALUES
('2024-01-15', 'Banking', 500000000000, 2.50),
('2024-01-15', 'Hydropower', 200000000000, 3.75),
('2024-01-15', 'Telecom', 150000000000, 1.25),
('2024-06-18', 'Banking', 550000000000, 2.85),
('2024-06-18', 'Hydropower', 220000000000, 4.20),
('2024-06-18', 'Telecom', 160000000000, 1.50),
('2024-12-20', 'Banking', 600000000000, 3.10),
('2024-12-20', 'Hydropower', 250000000000, 4.75),
('2024-12-20', 'Telecom', 170000000000, 1.80),
('2025-01-08', 'Banking', 620000000000, 3.25),
('2025-01-08', 'Hydropower', 260000000000, 5.10),
('2025-01-08', 'Telecom', 175000000000, 2.00),
('2025-05-05', 'Banking', 650000000000, 3.50),
('2025-05-05', 'Hydropower', 280000000000, 5.50),
('2025-05-05', 'Telecom', 180000000000, 2.25);

-- Insert Sample Stock Prices for 2024
INSERT INTO stock_prices (company_id, trade_date, open_price, high_price, low_price, close_price, total_traded_quantity, total_traded_value, previous_close) VALUES
(1, '2024-01-15', 850.00, 865.50, 845.00, 860.25, 50000, 43000000, 855.00),
(1, '2024-02-20', 860.25, 875.00, 855.50, 870.50, 55000, 48000000, 860.25),
(1, '2024-03-10', 870.50, 885.75, 865.00, 880.25, 60000, 53000000, 870.50),
(1, '2024-06-18', 900.00, 915.50, 895.00, 910.25, 65000, 59000000, 905.00),
(1, '2024-12-20', 950.00, 965.75, 945.00, 960.50, 70000, 67000000, 955.00),
(2, '2024-01-15', 1200.00, 1215.50, 1195.00, 1210.25, 80000, 97000000, 1205.00),
(2, '2024-06-18', 1250.00, 1265.75, 1245.00, 1260.50, 85000, 107000000, 1255.00),
(2, '2024-12-20', 1300.00, 1315.50, 1295.00, 1310.25, 90000, 118000000, 1305.00),
(3, '2024-01-15', 450.00, 462.50, 445.00, 458.75, 120000, 55000000, 455.00),
(3, '2024-06-18', 480.00, 492.50, 475.00, 488.75, 130000, 63500000, 485.00),
(3, '2024-12-20', 520.00, 532.50, 515.00, 528.75, 140000, 74000000, 525.00),
(4, '2024-01-15', 380.00, 392.50, 375.00, 388.75, 150000, 58000000, 385.00),
(4, '2024-06-18', 410.00, 422.50, 405.00, 418.75, 160000, 67000000, 415.00),
(4, '2024-12-20', 450.00, 462.50, 445.00, 458.75, 170000, 78000000, 455.00),
(5, '2024-01-15', 920.00, 935.50, 915.00, 930.25, 45000, 42000000, 925.00),
(5, '2024-06-18', 960.00, 975.50, 955.00, 970.25, 50000, 48500000, 965.00),
(5, '2024-12-20', 1010.00, 1025.50, 1005.00, 1020.25, 55000, 56000000, 1015.00);

-- Insert Sample Stock Prices for 2025
INSERT INTO stock_prices (company_id, trade_date, open_price, high_price, low_price, close_price, total_traded_quantity, total_traded_value, previous_close) VALUES
(1, '2025-01-08', 960.50, 975.75, 955.00, 970.25, 72000, 70000000, 960.50),
(1, '2025-02-15', 970.25, 985.50, 965.00, 980.75, 75000, 73500000, 970.25),
(1, '2025-03-20', 980.75, 995.25, 975.00, 990.50, 78000, 77000000, 980.75),
(1, '2025-05-05', 1000.00, 1015.50, 995.00, 1010.25, 80000, 81000000, 1005.00),
(2, '2025-01-08', 1310.25, 1325.75, 1305.00, 1320.50, 95000, 125000000, 1310.25),
(2, '2025-02-15', 1320.50, 1335.25, 1315.00, 1330.75, 98000, 130000000, 1320.50),
(2, '2025-03-20', 1330.75, 1345.50, 1325.00, 1340.25, 100000, 134000000, 1330.75),
(2, '2025-05-05', 1350.00, 1365.75, 1345.00, 1360.50, 105000, 143000000, 1355.00),
(3, '2025-01-08', 528.75, 542.50, 525.00, 538.75, 145000, 78000000, 528.75),
(3, '2025-02-15', 538.75, 552.50, 535.00, 548.75, 150000, 82000000, 538.75),
(3, '2025-03-20', 548.75, 562.50, 545.00, 558.75, 155000, 86000000, 548.75),
(3, '2025-05-05', 568.00, 582.50, 565.00, 578.75, 160000, 92000000, 573.00),
(6, '2025-01-08', 550.00, 562.50, 545.00, 558.75, 110000, 61000000, 555.00),
(6, '2025-02-15', 558.75, 572.50, 555.00, 568.75, 115000, 65000000, 558.75),
(6, '2025-03-20', 568.75, 582.50, 565.00, 578.75, 120000, 69000000, 568.75),
(6, '2025-05-05', 588.00, 602.50, 585.00, 598.75, 125000, 74000000, 593.00);

-- Create Indexes for Better Performance
CREATE INDEX idx_trade_date ON stock_prices(trade_date);
CREATE INDEX idx_company_id ON stock_prices(company_id);
CREATE INDEX idx_sector ON companies(sector);
CREATE INDEX idx_market_date ON market_summary(trade_date);

-- Create View for Stock Performance Analysis
CREATE VIEW v_stock_performance AS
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
JOIN companies c ON sp.company_id = c.id;

-- Create View for Market Overview
CREATE VIEW v_market_overview AS
SELECT 
    trade_date,
    total_traded_value,
    total_traded_quantity,
    advance,
    decline,
    unchanged,
    nifty_index,
    sensitive_index,
    ROUND(((nifty_index - LAG(nifty_index) OVER (ORDER BY trade_date)) / LAG(nifty_index) OVER (ORDER BY trade_date)) * 100, 2) AS nifty_change,
    ROUND(((sensitive_index - LAG(sensitive_index) OVER (ORDER BY trade_date)) / LAG(sensitive_index) OVER (ORDER BY trade_date)) * 100, 2) AS sensitive_change
FROM market_summary;

-- Create View for Top Gainers
CREATE VIEW v_top_gainers AS
SELECT 
    c.symbol,
    c.company_name,
    sp.trade_date,
    sp.close_price,
    ROUND(((sp.close_price - sp.previous_close) / sp.previous_close) * 100, 2) AS gain_percent
FROM stock_prices sp
JOIN companies c ON sp.company_id = c.id
WHERE sp.trade_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
ORDER BY gain_percent DESC
LIMIT 10;

-- Create View for Sector Analysis
CREATE VIEW v_sector_analysis AS
SELECT 
    sector,
    COUNT(*) AS total_companies,
    AVG(close_price) AS avg_price,
    SUM(total_traded_quantity) AS total_volume,
    SUM(total_traded_value) AS total_value
FROM v_stock_performance
GROUP BY sector;

-- Sample Queries for Portfolio Documentation

-- Query 1: Get Latest Stock Prices
-- SELECT c.symbol, c.company_name, sp.close_price, sp.change_percent, sp.trade_date
-- FROM v_stock_performance sp
-- JOIN companies c ON sp.symbol = c.symbol
-- WHERE sp.trade_date = (SELECT MAX(trade_date) FROM stock_prices)
-- ORDER BY sp.change_percent DESC;

-- Query 2: Monthly Market Trend
-- SELECT 
--     DATE_FORMAT(trade_date, '%Y-%m') AS month,
--     AVG(nifty_index) AS avg_nifty,
--     AVG(sensitive_index) AS avg_sensitive,
--     SUM(total_traded_value) AS monthly_volume
-- FROM market_summary
-- GROUP BY DATE_FORMAT(trade_date, '%Y-%m')
-- ORDER BY month;

-- Query 3: Sector-wise Performance
-- SELECT 
--     sector_name,
--     AVG(change_percent) AS avg_change,
--     SUM(market_cap) AS total_market_cap
-- FROM sector_performance
-- WHERE trade_date >= DATE_SUB(CURDATE(), INTERVAL 1 YEAR)
-- GROUP BY sector_name
-- ORDER BY avg_change DESC;

-- Query 4: Most Active Stocks by Volume
-- SELECT 
--     c.symbol,
--     c.company_name,
--     SUM(sp.total_traded_quantity) AS total_volume,
--     AVG(sp.close_price) AS avg_price
-- FROM stock_prices sp
-- JOIN companies c ON sp.company_id = c.id
-- WHERE sp.trade_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
-- GROUP BY c.symbol, c.company_name
-- ORDER BY total_volume DESC
-- LIMIT 10;

-- Query 5: Price History for Specific Stock
-- SELECT 
--     trade_date,
--     open_price,
--     high_price,
--     low_price,
--     close_price,
--     total_traded_quantity
-- FROM stock_prices sp
-- JOIN companies c ON sp.company_id = c.id
-- WHERE c.symbol = 'NABIL'
-- AND sp.trade_date BETWEEN '2024-01-01' AND '2025-05-05'
-- ORDER BY trade_date;