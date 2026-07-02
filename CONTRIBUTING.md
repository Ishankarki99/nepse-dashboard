# Contributing to NEPSE Dashboard

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Accept constructive criticism gracefully

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/nepse-dashboard.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes and commit them
5. Push to your fork: `git push origin feature/your-feature-name`
6. Submit a pull request

## How to Contribute

### Reporting Bugs

- Use the GitHub issue tracker
- Describe the bug clearly with steps to reproduce
- Include screenshots if applicable
- Specify your environment (OS, PHP version, browser)

### Suggesting Features

- Open an issue with the label "enhancement"
- Describe the feature and its use case
- Explain why it would be valuable

### Code Contributions

- Check existing issues and PRs before starting
- Keep changes focused and minimal
- Write clean, well-documented code
- Add tests if applicable

## Development Setup

### Prerequisites

- PHP 7.4 or higher
- MySQL 8.0 or higher
- XAMPP/WAMP/LAMP stack
- Git

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/nepse-dashboard.git
   cd nepse-dashboard
   ```

2. **Install dependencies**
   ```bash
   # No composer dependencies currently, but if added:
   composer install
   ```

3. **Setup database**
   ```bash
   # Create database
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS nepse_dashboard;"
   
   # Import schema
   mysql -u root -p nepse_dashboard < database/nepse_data.sql
   ```

4. **Configure environment**
   ```bash
   # Update database credentials in includes/config.php
   $host = "localhost";
   $dbname = "nepse_dashboard";
   $username = "root";
   $password = "";
   ```

5. **Start development server**
   ```bash
   # Using PHP built-in server
   php -S localhost:8000
   
   # Or use XAMPP and visit http://localhost/nepse-dashboard/
   ```

6. **Verify setup**
   ```bash
   # Visit test page
   http://localhost/nepse-dashboard/test_connection.php
   ```

## Coding Standards

### PHP

- Follow PSR-12 coding standard
- Use meaningful variable and function names
- Add PHPDoc comments for functions
- Use prepared statements for all database queries
- Handle errors with try-catch blocks

**Example:**
```php
/**
 * Fetch stock prices with optional filters
 *
 * @param PDO $pdo Database connection
 * @param array $filters Optional filters (sector, start_date, end_date)
 * @return array Stock price data
 */
function getStockPrices(PDO $pdo, array $filters = []): array {
    try {
        $sql = "SELECT * FROM stock_prices WHERE 1=1";
        $params = [];
        
        if (isset($filters['sector'])) {
            $sql .= " AND sector = :sector";
            $params[':sector'] = $filters['sector'];
        }
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
        
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        return [];
    }
}
```

### JavaScript

- Use ES6+ features (const, let, arrow functions, async/await)
- Use meaningful variable names
- Add JSDoc comments for functions
- Handle errors gracefully
- Avoid global variables

**Example:**
```javascript
/**
 * Fetch data from API endpoint
 * @param {string} url - API endpoint URL
 * @returns {Promise<Object>} JSON response data
 */
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}
```

### CSS

- Use BEM naming convention or similar
- Mobile-first responsive design
- Use CSS variables for colors and spacing
- Comment complex sections

**Example:**
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --spacing-unit: 8px;
}

.card {
    padding: calc(var(--spacing-unit) * 2);
    background: var(--primary-color);
}
```

## Commit Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

**Examples:**
```
feat: add dark mode toggle to dashboard
fix: resolve sector filter bug in stock_prices.php
docs: update README with new API endpoints
style: improve responsive design for mobile
refactor: optimize database queries with indexes
```

## Pull Request Process

1. **Update documentation** if needed
2. **Test your changes** thoroughly
3. **Ensure code follows standards** (PSR-12 for PHP)
4. **Create a clear PR description**:
   - What does this PR do?
   - Why is this change needed?
   - How can it be tested?
   - Screenshots if UI changes

5. **Link related issues** using keywords:
   - "Closes #123"
   - "Fixes #456"
   - "Relates to #789"

6. **Be responsive** to review feedback

## Project Structure

```
nepse-dashboard/
├── api/                    # API endpoints
│   ├── market_summary.php
│   ├── stock_prices.php
│   ├── top_gainers.php
│   └── sector_performance.php
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── dashboard.js
├── database/
│   └── nepse_data.sql
├── includes/
│   └── config.php
├── sql_queries/
│   └── advanced_queries.sql
├── index.php
├── test_connection.php
└── README.md
```

## Questions?

Feel free to open an issue for any questions or clarifications needed.

## Recognition

Contributors will be acknowledged in the README.md file. Thank you for helping improve this project!