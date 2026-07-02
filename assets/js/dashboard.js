// ========================================
// NEPSE Dashboard - Professional JavaScript
// Modern ES6+ with Advanced Features
// ========================================

// API Endpoints
const API = {
    marketSummary: '/nepse/api/market_summary.php',
    stockPrices: '/nepse/api/stock_prices.php',
    topGainers: '/nepse/api/top_gainers.php',
    sectorPerformance: '/nepse/api/sector_performance.php'
};

// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.createToggleButton();
    }

    createToggleButton() {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'theme-toggle';
        toggleBtn.innerHTML = this.currentTheme === 'light' ? '🌙' : '☀️';
        toggleBtn.title = 'Toggle Dark Mode';
        toggleBtn.addEventListener('click', () => this.toggle());
        document.querySelector('header').appendChild(toggleBtn);
    }

    toggle() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        
        // Update button icon
        const toggleBtn = document.querySelector('.theme-toggle');
        if (toggleBtn) {
            toggleBtn.innerHTML = this.currentTheme === 'light' ? '🌙' : '☀️';
        }
        
        // Re-render charts with new theme colors
        if (window.chartInstances) {
            window.chartInstances.forEach(chart => chart.update());
        }
    }
}

// Search and Filter Manager
class SearchFilterManager {
    constructor() {
        this.searchTimeout = null;
        this.init();
    }

    init() {
        this.createSearchBox();
        this.createExportButton();
    }

    createSearchBox() {
        const filterControls = document.querySelector('.filter-controls');
        if (!filterControls) return;

        const searchBox = document.createElement('div');
        searchBox.className = 'search-box';
        searchBox.innerHTML = '<input type="text" id="search-input" placeholder="Search by symbol or company name...">';
        filterControls.appendChild(searchBox);

        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                clearTimeout(this.searchTimeout);
                this.searchTimeout = setTimeout(() => {
                    this.filterTable(e.target.value);
                }, 300);
            });
        }
    }

    createExportButton() {
        const tableSection = document.querySelector('.table-section');
        if (!tableSection) return;

        const exportBtn = document.createElement('button');
        exportBtn.className = 'export-btn';
        exportBtn.innerHTML = '📥 Export to CSV';
        exportBtn.addEventListener('click', () => this.exportToCSV());
        
        const header = tableSection.querySelector('h2');
        if (header) {
            header.appendChild(exportBtn);
        }
    }

    filterTable(searchTerm) {
        const tbody = document.getElementById('stock-table-body');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');
        const term = searchTerm.toLowerCase().trim();

        rows.forEach(row => {
            if (row.classList.contains('loading')) return;
            
            const symbol = row.querySelector('td:first-child')?.textContent.toLowerCase() || '';
            const companyName = row.querySelector('td:nth-child(2)')?.textContent.toLowerCase() || '';
            
            if (symbol.includes(term) || companyName.includes(term)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    exportToCSV() {
        const table = document.getElementById('stock-table');
        if (!table) return;

        const rows = table.querySelectorAll('tr');
        let csv = [];

        rows.forEach(row => {
            const cells = row.querySelectorAll('td, th');
            const rowData = Array.from(cells).map(cell => {
                return '"' + cell.textContent.replace(/"/g, '""') + '"';
            });
            csv.push(rowData.join(','));
        });

        const csvContent = csv.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `nepse_stock_data_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showNotification('CSV exported successfully!', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#28a745' : '#17a2b8'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            font-weight: 600;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }
}

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Initialize managers
    window.themeManager = new ThemeManager();
    window.searchFilterManager = new SearchFilterManager();
    
    // Initialize dashboard components
    initializeDashboard();
    setupFilters();
});

// Setup Filter Event Listeners
function setupFilters() {
    const sectorFilter = document.getElementById('sector-filter');
    const yearFilter = document.getElementById('year-filter');
    
    if (sectorFilter) {
        sectorFilter.addEventListener('change', () => loadStockPrices());
    }
    
    if (yearFilter) {
        yearFilter.addEventListener('change', () => loadStockPrices());
    }
}

// Initialize All Dashboard Components
async function initializeDashboard() {
    try {
        showLoadingState();
        await Promise.all([
            loadMarketSummary(),
            loadStockPrices(),
            loadTopGainers(),
            loadCharts()
        ]);
        hideLoadingState();
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showError('Failed to load dashboard data');
    }
}

// Show/Hide Loading State
function showLoadingState() {
    document.body.style.opacity = '0.7';
    document.body.style.pointerEvents = 'none';
}

function hideLoadingState() {
    document.body.style.opacity = '1';
    document.body.style.pointerEvents = 'all';
}

function showError(message) {
    hideLoadingState();
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #dc3545;
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 600;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    setTimeout(() => document.body.removeChild(errorDiv), 5000);
}

// Load Market Summary Data
async function loadMarketSummary() {
    try {
        const response = await fetch(API.marketSummary);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            const latest = data.data[0];
            
            // Update market summary cards
            document.getElementById('nifty-index').textContent = formatNumber(latest.nifty_index);
            document.getElementById('sensitive-index').textContent = formatNumber(latest.sensitive_index);
            document.getElementById('total-volume').textContent = formatNumber(latest.total_traded_quantity);
            document.getElementById('total-value').textContent = 'Rs. ' + formatNumber(latest.total_traded_value);
            
            // Update advance/decline
            document.getElementById('advance-count').textContent = latest.advance;
            document.getElementById('decline-count').textContent = latest.decline;
            document.getElementById('unchanged-count').textContent = latest.unchanged;
            
            // Calculate and display changes
            if (data.data.length > 1) {
                const previous = data.data[1];
                const niftyChange = ((latest.nifty_index - previous.nifty_index) / previous.nifty_index * 100).toFixed(2);
                const sensitiveChange = ((latest.sensitive_index - previous.sensitive_index) / previous.sensitive_index * 100).toFixed(2);
                
                const niftyChangeEl = document.getElementById('nifty-change');
                const sensitiveChangeEl = document.getElementById('sensitive-change');
                
                niftyChangeEl.textContent = (niftyChange >= 0 ? '+' : '') + niftyChange + '%';
                niftyChangeEl.className = 'change ' + (niftyChange >= 0 ? 'positive' : 'negative');
                
                sensitiveChangeEl.textContent = (sensitiveChange >= 0 ? '+' : '') + sensitiveChange + '%';
                sensitiveChangeEl.className = 'change ' + (sensitiveChange >= 0 ? 'positive' : 'negative');
            }
        }
    } catch (error) {
        console.error('Error loading market summary:', error);
    }
}

// Load Stock Prices Table
async function loadStockPrices() {
    const sectorFilter = document.getElementById('sector-filter')?.value || '';
    const yearFilter = document.getElementById('year-filter')?.value || '';
    
    try {
        let url = API.stockPrices;
        const params = new URLSearchParams();
        
        if (sectorFilter) params.append('sector', sectorFilter);
        if (yearFilter) params.append('start_date', yearFilter + '-01-01');
        if (yearFilter) params.append('end_date', yearFilter + '-12-31');
        
        if (params.toString()) {
            url += '?' + params.toString();
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        const tbody = document.getElementById('stock-table-body');
        
        if (data.success && data.data.length > 0) {
            tbody.innerHTML = data.data.map(stock => `
                <tr>
                    <td><strong>${stock.symbol}</strong></td>
                    <td>${stock.company_name}</td>
                    <td>${stock.sector}</td>
                    <td>${formatDate(stock.trade_date)}</td>
                    <td>${formatPrice(stock.open_price)}</td>
                    <td>${formatPrice(stock.high_price)}</td>
                    <td>${formatPrice(stock.low_price)}</td>
                    <td><strong>${formatPrice(stock.close_price)}</strong></td>
                    <td class="${stock.change_percent >= 0 ? 'positive' : 'negative'}">
                        ${stock.change_percent >= 0 ? '+' : ''}${stock.change_percent}%
                    </td>
                    <td>${formatNumber(stock.total_traded_quantity)}</td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="10" class="loading">No data available</td></tr>';
        }
    } catch (error) {
        console.error('Error loading stock prices:', error);
        document.getElementById('stock-table-body').innerHTML = 
            '<tr><td colspan="10" class="loading">Error loading data</td></tr>';
    }
}

// Load Top Gainers
async function loadTopGainers() {
    try {
        const response = await fetch(API.topGainers);
        const data = await response.json();
        
        const container = document.getElementById('top-gainers-list');
        
        if (data.success && data.data.length > 0) {
            container.innerHTML = data.data.map(gainer => `
                <div class="gainer-card">
                    <div class="symbol">${gainer.symbol}</div>
                    <div class="company-name">${gainer.company_name}</div>
                    <div class="gain">+${gainer.gain_percent}%</div>
                    <div class="trade-date">${formatDate(gainer.trade_date)}</div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<p class="loading">No top gainers data available</p>';
        }
    } catch (error) {
        console.error('Error loading top gainers:', error);
    }
}

// Load Charts
async function loadCharts() {
    try {
        await Promise.all([
            loadMarketTrendChart(),
            loadSectorChart()
        ]);
    } catch (error) {
        console.error('Error loading charts:', error);
    }
}

// Load Market Trend Chart
async function loadMarketTrendChart() {
    try {
        const response = await fetch(API.marketSummary);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            const ctx = document.getElementById('marketTrendChart').getContext('2d');
            
            const labels = data.data.reverse().map(item => formatDate(item.trade_date));
            const niftyData = data.data.reverse().map(item => item.nifty_index);
            const sensitiveData = data.data.reverse().map(item => item.sensitive_index);
            
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const textColor = isDark ? '#e4e6eb' : '#2c3e50';
            const gridColor = isDark ? '#3a3a4c' : '#e0e0e0';
            
            const chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Nifty Index',
                            data: niftyData,
                            borderColor: '#667eea',
                            backgroundColor: 'rgba(102, 126, 234, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 5,
                            pointHoverRadius: 7
                        },
                        {
                            label: 'Sensitive Index',
                            data: sensitiveData,
                            borderColor: '#764ba2',
                            backgroundColor: 'rgba(118, 75, 162, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 5,
                            pointHoverRadius: 7
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                color: textColor,
                                font: {
                                    size: 12,
                                    weight: 'bold'
                                }
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: '#fff',
                            bodyColor: '#fff',
                            borderColor: '#667eea',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            ticks: {
                                callback: function(value) {
                                    return formatNumber(value);
                                },
                                color: textColor
                            },
                            grid: {
                                color: gridColor
                            }
                        },
                        x: {
                            ticks: {
                                color: textColor
                            },
                            grid: {
                                color: gridColor
                            }
                        }
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            });
            
            // Store chart instance for theme updates
            if (!window.chartInstances) window.chartInstances = [];
            window.chartInstances.push(chart);
        }
    } catch (error) {
        console.error('Error loading market trend chart:', error);
    }
}

// Load Sector Performance Chart
async function loadSectorChart() {
    try {
        const response = await fetch(API.sectorPerformance);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            const ctx = document.getElementById('sectorChart').getContext('2d');
            
            // Get latest sector data
            const latestDate = data.data[0].trade_date;
            const latestSectors = data.data.filter(item => item.trade_date === latestDate);
            
            const labels = latestSectors.map(item => item.sector_name);
            const changeData = latestSectors.map(item => item.change_percent);
            
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const textColor = isDark ? '#e4e6eb' : '#2c3e50';
            const gridColor = isDark ? '#3a3a4c' : '#e0e0e0';
            
            const chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Change %',
                        data: changeData,
                        backgroundColor: [
                            'rgba(102, 126, 234, 0.8)',
                            'rgba(118, 75, 162, 0.8)',
                            'rgba(40, 167, 69, 0.8)',
                            'rgba(255, 193, 7, 0.8)',
                            'rgba(220, 53, 69, 0.8)'
                        ],
                        borderColor: [
                            'rgba(102, 126, 234, 1)',
                            'rgba(118, 75, 162, 1)',
                            'rgba(40, 167, 69, 1)',
                            'rgba(255, 193, 7, 1)',
                            'rgba(220, 53, 69, 1)'
                        ],
                        borderWidth: 2,
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: '#fff',
                            bodyColor: '#fff',
                            borderColor: '#667eea',
                            borderWidth: 1,
                            callbacks: {
                                label: function(context) {
                                    return context.parsed.y.toFixed(2) + '%';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                },
                                color: textColor
                            },
                            grid: {
                                color: gridColor
                            }
                        },
                        x: {
                            ticks: {
                                color: textColor
                            },
                            grid: {
                                color: gridColor
                            }
                        }
                    }
                }
            });
            
            // Store chart instance for theme updates
            if (!window.chartInstances) window.chartInstances = [];
            window.chartInstances.push(chart);
        }
    } catch (error) {
        console.error('Error loading sector chart:', error);
    }
}

// Helper Functions
function formatNumber(number) {
    if (number >= 1000000000) {
        return (number / 1000000000).toFixed(2) + 'B';
    } else if (number >= 1000000) {
        return (number / 1000000).toFixed(2) + 'M';
    } else if (number >= 1000) {
        return (number / 1000).toFixed(2) + 'K';
    }
    return number.toFixed(2);
}

function formatPrice(price) {
    return parseFloat(price).toFixed(2);
}

function formatDate(dateString) {
    if (!dateString) return '--';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Debounce utility function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling for uncaught errors
window.addEventListener('error', (event) => {
    console.error('Uncaught error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});