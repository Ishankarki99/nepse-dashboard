# NEPSE Dashboard - Quick Setup Guide

## ⚡ Quick Start (5 Minutes)

### Step 1: Start XAMPP
1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** modules
3. Ensure both are running (green status)

### Step 2: Create Database
1. Open browser and go to: `http://localhost/phpmyadmin`
2. Click **"New"** to create a new database
3. Database name: `nepse_dashboard`
4. Click **"Create"**

### Step 3: Import Database
**Option A: Using phpMyAdmin (Easiest)**
1. Select the `nepse_dashboard` database
2. Click **"Import"** tab
3. Click **"Choose File"** and select: `database/nepse_data.sql`
4. Click **"Go"** at the bottom
5. Wait for success message

**Option B: Using Command Line**
```bash
cd c:/xampp/htdocs/New folder
mysql -u root nepse_dashboard < database/nepse_data.sql
```
(No password needed for default XAMPP setup)

### Step 4: Test Connection
1. Open browser and go to: `http://localhost/New%20folder/test_connection.php`
2. You should see all green checkmarks (✓)
3. If any test fails, check the error messages

### Step 5: View Dashboard
1. Open browser and go to: `http://localhost/New%20folder/index.php`
2. You should see the NEPSE Dashboard with:
   - Market summary cards
   - Interactive charts
   - Stock prices table
   - Top gainers section

## 📋 Verification Checklist

- [ ] XAMPP Apache and MySQL are running
- [ ] Database `nepse_dashboard` created
- [ ] Database imported successfully (4 tables created)
- [ ] test_connection.php shows all green checkmarks
- [ ] Dashboard loads with data
- [ ] Charts are displayed
- [ ] Stock table shows data
- [ ] Filters work (sector and year)

## 🐛 Troubleshooting

### Problem: "Database Connection Failed"
**Solution:**
- Check if MySQL is running in XAMPP
- Verify credentials in `includes/config.php`
- Default credentials: username=`root`, password=`""` (empty string)

### Problem: "Table not found"
**Solution:**
- Import the database again using `database/nepse_data.sql`
- Make sure you're importing into `nepse_dashboard` database

### Problem: "No data showing in dashboard"
**Solution:**
- Run `test_connection.php` to diagnose
- Check browser console (F12) for JavaScript errors
- Verify API endpoints are accessible

### Problem: "Charts not loading"
**Solution:**
- Check internet connection (Chart.js loads from CDN)
- Open browser console to see errors
- Ensure JavaScript is enabled

### Problem: "Page not found (404)"
**Solution:**
- Make sure you're accessing via `http://localhost/New%20folder/`
- Check that all files are in the correct location
- Verify Apache is running

## 📁 File Structure Verification

After setup, you should have these files:

```
New folder/
├── database/
│   └── nepse_data.sql          ✓ Database schema
├── api/
│   ├── market_summary.php      ✓ API endpoint
│   ├── stock_prices.php        ✓ API endpoint
│   ├── top_gainers.php         ✓ API endpoint
│   └── sector_performance.php  ✓ API endpoint
├── includes/
│   └── config.php              ✓ Database config
├── assets/
│   ├── css/
│   │   └── style.css           ✓ Styling
│   └── js/
│       └── dashboard.js        ✓ JavaScript
├── sql_queries/
│   └── advanced_queries.sql    ✓ SQL queries
├── index.php                   ✓ Main page
├── test_connection.php         ✓ Test script
├── README.md                   ✓ Documentation
└── .gitignore                  ✓ Git ignore
```

## 🎯 What You Should See

### Dashboard Features:
1. **4 Market Summary Cards** - Nifty Index, Sensitive Index, Volume, Value with change indicators
2. **Advance/Decline Status** - Green/Red/Gray boxes with counts
3. **2 Interactive Charts** - Market trend line chart, Sector performance bar chart
4. **Stock Prices Table** - Filterable by sector and year with search functionality
5. **Top Gainers Section** - Top 10 performing stocks with gain percentages
6. **Dark Mode Toggle** - Click 🌙 in top-right to toggle dark/light theme
7. **Search Box** - Real-time search by symbol or company name
8. **Export Button** - Click "📥 Export to CSV" to download data
9. **Smooth Animations** - Hover effects, fade-in animations, loading states
10. **Responsive Design** - Works on mobile, tablet, and desktop

### Data Displayed:
- **15 Companies** across 3 sectors (Banking, Hydropower, Telecom)
- **2024-2025 Data** with multiple trading dates
- **Market Summary** for 17 trading days
- **Sector Performance** data for 15 dates

## 🚀 Next Steps

### For GitHub Portfolio:
1. Initialize git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NEPSE Dashboard with SQL analytics"
   ```

2. Create GitHub repository and push:
   ```bash
   git remote add origin https://github.com/yourusername/nepse-dashboard.git
   git branch -M main
   git push -u origin main
   ```

3. Add screenshots to README:
   - Take screenshots of dashboard
   - Take screenshots of SQL queries
   - Update README.md with images

### For Resume:
Add these bullet points:
- "Designed and implemented NEPSE stock market dashboard using PHP, MySQL, and Chart.js"
- "Created normalized database schema with 4 tables, 4 views, and 12+ advanced SQL queries"
- "Built RESTful API endpoints serving JSON data to frontend"
- "Implemented interactive data visualization with filtering capabilities"
- "Demonstrated SQL expertise through window functions, CTEs, and complex analytical queries"

## 📊 SQL Queries to Highlight

Showcase these in your portfolio:
1. **Moving Averages** - Window functions with ROWS BETWEEN
2. **Sector Analysis** - STDDEV for volatility calculation
3. **Year-over-Year** - Conditional aggregation with CASE
4. **Correlation Analysis** - CORR() function for stock relationships
5. **Market Breadth** - LAG() for comparative analysis

## 💡 Tips for Presentation

1. **Live Demo**: Show the dashboard running on localhost
2. **Code Walkthrough**: Explain the database schema and relationships
3. **SQL Highlights**: Show 2-3 complex queries from advanced_queries.sql
4. **Architecture**: Explain the RESTful API design
5. **Features**: Demonstrate filtering and chart interactions

## 📞 Support

If you encounter issues:
1. Check `test_connection.php` for diagnostics
2. Review error messages in browser console (F12)
3. Verify all files are in correct locations
4. Ensure XAMPP services are running

---

**Success!** Your NEPSE Dashboard is now ready for portfolio showcase! 🎉