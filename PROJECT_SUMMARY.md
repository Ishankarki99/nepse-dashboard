# NEPSE Dashboard - Professional Portfolio Project

## 🎉 Production-Ready Portfolio Project

A **professional-grade** NEPSE (Nepal Stock Exchange) data analytics dashboard designed to showcase full-stack development skills .

## 📦 What's Included

### 1. Database (database/nepse_data.sql)
- **4 Main Tables**: companies, stock_prices, market_summary, sector_performance
- **4 Views**: v_stock_performance, v_market_overview, v_top_gainers, v_sector_analysis
- **Indexes**: Optimized for performance
- **Sample Data**: 2024-2025 data for 15 companies across 3 sectors

### 2. Backend API (api/)
- **4 RESTful Endpoints** returning JSON data
- **PDO Prepared Statements** for security
- **Filtering Capabilities** (sector, year)
- **Error Handling** with proper HTTP responses

### 3. Frontend Dashboard (index.php + assets/)
- **Responsive Design** with modern CSS Grid/Flexbox
- **Interactive Charts** using Chart.js
- **Real-time Data Loading** via JavaScript
- **Filter Controls** for sector and year
- **Mobile-Friendly** layout

### 4. SQL Portfolio (sql_queries/advanced_queries.sql)
**12 Advanced Queries Demonstrating:**
1. Window functions (OVER, PARTITION BY, ROWS BETWEEN)
2. Moving averages (5-day, 20-day)
3. Monthly trend analysis with DATE_FORMAT
4. Sector comparison with STDDEV volatility
5. Top active stocks by volume
6. Cumulative returns with FIRST_VALUE
7. Market breadth analysis (advance/decline)
8. Sector rotation with RANK()
9. Volume-price correlation
10. Year-over-year comparison (2024 vs 2025)
11. Stock correlation analysis with CORR()
12. Best/worst performing days with CTEs

### 5. Documentation
- **README.md** - Complete project documentation
- **SETUP_GUIDE.md** - Quick 5-minute setup instructions
- **Inline comments** in all code files


## 💼 Resume Highlights

### Technical Skills Demonstrated:
- **Database Design**: Normalized schema, foreign keys, indexes, views
- **SQL Expertise**: Window functions, CTEs, complex joins, aggregates
- **Backend Development**: PHP, PDO, RESTful APIs, JSON
- **Frontend Development**: HTML5, CSS3, JavaScript ES6+
- **Data Visualization**: Chart.js, interactive charts
- **Software Engineering**: Modular architecture, error handling, security

### Key Achievements:
- Designed database supporting 15 companies with historical data
- Built 4 RESTful API endpoints with filtering capabilities
- Created 12 complex SQL queries using advanced techniques
- Developed responsive dashboard with real-time data visualization
- Implemented proper security practices (PDO prepared statements)

## 📊 Database Statistics

- **15 Companies** listed
- **3 Sectors**: Banking, Hydropower, Telecom
- **2024-2025 Data** with 17+ trading days
- **50+ Stock Price Records**
- **4 Database Views** for analytics
- **12 Advanced SQL Queries**



## 📁 Project Structure

```
New folder/
├── database/
│   └── nepse_data.sql          # Complete database with data
├── api/
│   ├── market_summary.php      # Market data API
│   ├── stock_prices.php        # Stock prices API
│   ├── top_gainers.php         # Top gainers API
│   └── sector_performance.php  # Sector data API
├── includes/
│   └── config.php              # Database configuration
├── assets/
│   ├── css/style.css           # Modern responsive styling
│   └── js/dashboard.js         # Interactive JavaScript
├── sql_queries/
│   └── advanced_queries.sql    # 12 portfolio queries
├── index.php                   # Main dashboard
├── test_connection.php         # Setup verification
├── README.md                   # Full documentation
├── SETUP_GUIDE.md              # Quick start guide
└── .gitignore                  # Git configuration
```

## 🎨 Dashboard Features

### Core Features
1. **Market Summary Cards** - Nifty/Sensitive Index with real-time changes
2. **Advance/Decline Indicators** - Market breadth visualization
3. **Interactive Charts** - Market trends & sector performance with Chart.js
4. **Stock Table** - Filterable by sector, year, and searchable
5. **Top Gainers** - Best performing stocks display
6. **Responsive Design** - Works on all devices (mobile, tablet, desktop)

### Professional Enhancements
7. **Dark Mode Toggle** - Persistent theme preference with localStorage
8. **Advanced Search** - Real-time filtering by symbol or company name
9. **CSV Export** - One-click data export functionality
10. **Loading States** - Professional loading animations
11. **Error Handling** - User-friendly error messages
12. **Notification System** - Success/error notifications
13. **Smooth Animations** - Fade-in, hover effects, transitions
14. **Custom Scrollbar** - Themed scrollbar styling
15. **Print-Friendly** - Optimized print styles

## 🔥 SQL Techniques to Highlight

### For Interviews/Discussions:

1. **Window Functions**: "I used OVER() and PARTITION BY for moving averages"
2. **CTEs**: "Implemented WITH clause for complex market analysis"
3. **Correlation**: "Used CORR() function to analyze stock relationships"
4. **Conditional Aggregation**: "Applied CASE statements for YoY comparison"
5. **Ranking**: "Utilized RANK() for sector rotation analysis"


## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- Database design and normalization
- Advanced SQL query writing
- Full-stack web development
- API design and implementation
- Data visualization techniques
- Responsive web design
- Version control with Git
- Software documentation

---



**Created**: 2024-2025 NEPSE Data Dashboard


**Technologies**: PHP, MySQL, JavaScript, Chart.js, HTML5, CSS3