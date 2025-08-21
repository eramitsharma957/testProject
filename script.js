document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initializeDashboard();
    
    // Set up navigation
    setupNavigation();
});

// Initialize the dashboard with data
function initializeDashboard() {
    // Populate overview section
    populateOverview();
    
    // Initialize charts
    initializeCharts();
    
    // Populate income analysis
    populateIncomeAnalysis();
    
    // Populate expense analysis
    populateExpenseAnalysis();
    
    // Populate transactions
    populateTransactions();
    
    // Populate monthly analysis
    populateMonthlyAnalysis();
    
    // Populate forecast
    populateForecast();
}

// Set up navigation between sections
function setupNavigation() {
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    const contentSections = document.querySelectorAll('.content-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all menu items
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked menu item
            this.classList.add('active');
            
            // Hide all content sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Show the corresponding content section
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// Populate overview section with data
function populateOverview() {
    const baseData = financialData.data.analytics.consumer.base.subject;
    const cashFlowData = financialData.data.analytics.consumer.cashFlow;
    const scoreData = financialData.data.analytics.consumer.score;
    
    // Set date period
    document.getElementById('date-period').textContent = 
        `${baseData.dataPeriod.startDate} - ${baseData.dataPeriod.endDate}`;
    
    // Set balance information
    document.getElementById('current-balance').textContent = 
        formatCurrency(baseData.kpi.balance.totalBalanceAmount);
    
    document.getElementById('average-balance').textContent = 
        formatCurrency(baseData.kpi.balance.averageBalanceAmount);
    
    // Set income and expense information
    document.getElementById('total-income').textContent = 
        formatCurrency(cashFlowData.periodAnalysis.incomeAmount.total);
    
    document.getElementById('total-expenses').textContent = 
        formatCurrency(Math.abs(cashFlowData.periodAnalysis.expensesAmount.total));
    
    // Set transaction information
    document.getElementById('total-transactions').textContent = 
        baseData.kpi.periodTransactionsCount.total;
    
    // Set savings information
    document.getElementById('total-savings').textContent = 
        formatCurrency(cashFlowData.periodAnalysis.savingAmount.total);
    
    // Set transaction score
    document.getElementById('transaction-score').textContent = scoreData.transactionScore;
    document.getElementById('score-area').textContent = `Area: ${scoreData.area}`;
    
    // Set income/expense ratio
    document.getElementById('income-expense-ratio').textContent = 
        cashFlowData.periodAnalysis.incomeExpensesRatio.toFixed(2);
}

// Initialize all charts
function initializeCharts() {
    // Monthly income vs expenses chart
    createMonthlyChart();
    
    // Income by category chart
    createIncomeCategoryChart();
    
    // Income trend chart
    createIncomeTrendChart();
    
    // Income distribution chart
    createIncomeDistributionChart();
    
    // Expense trend chart
    createExpenseTrendChart();
    
    // Expense distribution chart
    createExpenseDistributionChart();
    
    // Forecast chart
    createForecastChart();
}

// Create monthly income vs expenses chart
function createMonthlyChart() {
    const monthlyData = getMonthlyData();
    const ctx = document.getElementById('monthly-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: monthlyData.months,
            datasets: [
                {
                    label: 'Income',
                    data: monthlyData.income,
                    backgroundColor: 'rgba(75, 192, 192, 0.7)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Expenses',
                    data: monthlyData.expense,
                    backgroundColor: 'rgba(255, 99, 132, 0.7)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Create income by category chart
function createIncomeCategoryChart() {
    const incomeCategoryData = getIncomeByCategoryData();
    const ctx = document.getElementById('income-category-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: incomeCategoryData.categories,
            datasets: [
                {
                    data: incomeCategoryData.amounts,
                    backgroundColor: colorSchemes.income,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.raw);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((context.raw / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Create income trend chart
function createIncomeTrendChart() {
    const monthlyData = getMonthlyData();
    const ctx = document.getElementById('income-trend-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthlyData.months,
            datasets: [
                {
                    label: 'Income',
                    data: monthlyData.income,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Income: ' + formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Create income distribution chart
function createIncomeDistributionChart() {
    const incomeCategoryData = getIncomeByCategoryData();
    const ctx = document.getElementById('income-distribution-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: incomeCategoryData.categories,
            datasets: [
                {
                    data: incomeCategoryData.amounts,
                    backgroundColor: colorSchemes.income,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Create expense trend chart
function createExpenseTrendChart() {
    const monthlyData = getMonthlyData();
    const ctx = document.getElementById('expense-trend-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthlyData.months,
            datasets: [
                {
                    label: 'Expenses',
                    data: monthlyData.expense,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Expenses: ' + formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Create expense distribution chart
function createExpenseDistributionChart() {
    const expenseCategoryData = getExpenseByCategoryData();
    const ctx = document.getElementById('expense-distribution-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: expenseCategoryData.categories,
            datasets: [
                {
                    data: expenseCategoryData.amounts,
                    backgroundColor: colorSchemes.expense,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Create forecast chart
function createForecastChart() {
    const forecastData = getForecastData();
    const ctx = document.getElementById('forecast-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: forecastData.months,
            datasets: [
                {
                    label: 'Expected Income',
                    data: forecastData.income,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Expected Expenses',
                    data: forecastData.expense,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Expected Balance',
                    data: forecastData.balance,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.raw);
                        }
                    }
                }
            }
        }
    });
}

// Populate income analysis section
function populateIncomeAnalysis() {
    // Populate recurring income table
    const recurringIncomes = getRecurringIncomeData();
    const recurringIncomeTable = document.getElementById('recurring-income-table').getElementsByTagName('tbody')[0];
    
    recurringIncomes.forEach(income => {
        const row = recurringIncomeTable.insertRow();
        
        const sourceCell = row.insertCell(0);
        sourceCell.textContent = income.recurringOwner.name;
        
        const amountCell = row.insertCell(1);
        amountCell.textContent = formatCurrency(income.monthlyAverageAmount);
        
        const consistencyCell = row.insertCell(2);
        consistencyCell.textContent = income.consistency.toFixed(2);
        
        const categoryCell = row.insertCell(3);
        categoryCell.textContent = getCategoryName(income.category);
    });
}

// Populate expense analysis section
function populateExpenseAnalysis() {
    // Populate expense category table
    const expenseCategories = financialData.data.analytics.consumer.cashFlow.periodAnalysis.expensesByCategory;
    const expenseCategoryTable = document.getElementById('expense-category-table').getElementsByTagName('tbody')[0];
    
    // Sort expense categories by total amount (descending)
    const sortedExpenseCategories = [...expenseCategories].sort((a, b) => 
        Math.abs(b.amount.total) - Math.abs(a.amount.total)
    );
    
    sortedExpenseCategories.forEach(category => {
        const row = expenseCategoryTable.insertRow();
        
        const categoryCell = row.insertCell(0);
        categoryCell.textContent = getCategoryName(category.code);
        
        const amountCell = row.insertCell(1);
        amountCell.textContent = formatCurrency(Math.abs(category.amount.total));
        
        const countCell = row.insertCell(2);
        countCell.textContent = category.count.total;
        
        const averageCell = row.insertCell(3);
        averageCell.textContent = formatCurrency(Math.abs(category.amount.average));
    });
}

// Populate transactions section
function populateTransactions() {
    // Populate transaction table
    const transactions = getTransactionData();
    const transactionsTable = document.getElementById('transactions-table').getElementsByTagName('tbody')[0];
    
    // Populate month filter
    const monthFilter = document.getElementById('transaction-month-filter');
    const months = getAllMonths();
    
    months.forEach(month => {
        const option = document.createElement('option');
        const [year, monthNum] = month.split('-');
        option.value = month;
        option.textContent = `${getMonthName(parseInt(monthNum))} ${year}`;
        monthFilter.appendChild(option);
    });
    
    // Add event listeners to filters
    const typeFilter = document.getElementById('transaction-type-filter');
    
    function filterTransactions() {
        const selectedType = typeFilter.value;
        const selectedMonth = monthFilter.value;
        
        // Clear the table
        transactionsTable.innerHTML = '';
        
        // Filter transactions
        let filteredTransactions = [...transactions];
        
        if (selectedType === 'income') {
            filteredTransactions = filteredTransactions.filter(t => parseFloat(t.amount) > 0);
        } else if (selectedType === 'expense') {
            filteredTransactions = filteredTransactions.filter(t => parseFloat(t.amount) < 0);
        }
        
        if (selectedMonth !== 'all') {
            const [year, month] = selectedMonth.split('-');
            filteredTransactions = filteredTransactions.filter(t => {
                const [tYear, tMonth] = t.bookingDate.split('-');
                return tYear === year && tMonth === month;
            });
        }
        
        // Populate the table with filtered transactions
        filteredTransactions.forEach(transaction => {
            const row = transactionsTable.insertRow();
            
            const dateCell = row.insertCell(0);
            dateCell.textContent = transaction.bookingDate;
            
            const descriptionCell = row.insertCell(1);
            descriptionCell.textContent = transaction.description;
            
            const categoryCell = row.insertCell(2);
            categoryCell.textContent = getCategoryName(transaction.category);
            
            const amountCell = row.insertCell(3);
            const amount = parseFloat(transaction.amount);
            amountCell.textContent = formatCurrency(amount);
            amountCell.className = amount > 0 ? 'positive' : 'negative';
            
            const balanceCell = row.insertCell(4);
            balanceCell.textContent = formatCurrency(parseFloat(transaction.balance.amount));
        });
    }
    
    typeFilter.addEventListener('change', filterTransactions);
    monthFilter.addEventListener('change', filterTransactions);
    
    // Initial population
    filterTransactions();
}

// Populate monthly analysis section
function populateMonthlyAnalysis() {
    // Populate month selector
    const monthSelector = document.getElementById('month-selector');
    const months = getAllMonths();
    
    months.forEach(month => {
        const option = document.createElement('option');
        const [year, monthNum] = month.split('-');
        option.value = month;
        option.textContent = `${getMonthName(parseInt(monthNum))} ${year}`;
        monthSelector.appendChild(option);
    });
    
    // Add event listener to month selector
    monthSelector.addEventListener('change', function() {
        updateMonthlyAnalysis(this.value);
    });
    
    // Initial population with the first month
    if (months.length > 0) {
        updateMonthlyAnalysis(months[0]);
    }
}

// Update monthly analysis based on selected month
function updateMonthlyAnalysis(monthYear) {
    const monthlyAnalysis = getMonthlyAnalysis(monthYear);
    
    if (!monthlyAnalysis) return;
    
    // Update monthly metrics
    document.getElementById('monthly-income').textContent = formatCurrency(monthlyAnalysis.incomeAmount);
    document.getElementById('monthly-expenses').textContent = formatCurrency(Math.abs(monthlyAnalysis.expensesAmount));
    document.getElementById('monthly-savings').textContent = formatCurrency(monthlyAnalysis.savingAmount);
    document.getElementById('monthly-saving-ratio').textContent = monthlyAnalysis.savingRatio.toFixed(2);
    
    // Update monthly income category chart
    updateMonthlyIncomeCategoryChart(monthlyAnalysis);
    
    // Update monthly expense category chart
    updateMonthlyExpenseCategoryChart(monthlyAnalysis);
}

// Update monthly income category chart
function updateMonthlyIncomeCategoryChart(monthlyAnalysis) {
    const ctx = document.getElementById('monthly-income-category-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.monthlyIncomeCategoryChart) {
        window.monthlyIncomeCategoryChart.destroy();
    }
    
    const categories = monthlyAnalysis.incomeByCategory.map(item => getCategoryName(item.code));
    const amounts = monthlyAnalysis.incomeByCategory.map(item => item.amount);
    
    window.monthlyIncomeCategoryChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: categories,
            datasets: [
                {
                    data: amounts,
                    backgroundColor: colorSchemes.income,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.raw);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((context.raw / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Update monthly expense category chart
function updateMonthlyExpenseCategoryChart(monthlyAnalysis) {
    const ctx = document.getElementById('monthly-expense-category-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.monthlyExpenseCategoryChart) {
        window.monthlyExpenseCategoryChart.destroy();
    }
    
    const categories = monthlyAnalysis.expensesByCategory.map(item => getCategoryName(item.code));
    const amounts = monthlyAnalysis.expensesByCategory.map(item => Math.abs(item.amount));
    
    window.monthlyExpenseCategoryChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: categories,
            datasets: [
                {
                    data: amounts,
                    backgroundColor: colorSchemes.expense,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.raw);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((context.raw / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Populate forecast section
function populateForecast() {
    // Populate forecast table
    const forecast = financialData.data.analytics.consumer.cashFlow.insights.forecast;
    const forecastTable = document.getElementById('forecast-table').getElementsByTagName('tbody')[0];
    
    forecast.forEach(item => {
        const row = forecastTable.insertRow();
        
        const monthCell = row.insertCell(0);
        const [year, month] = item.month.split('-');
        monthCell.textContent = `${getMonthName(parseInt(month))} ${year}`;
        
        const incomeCell = row.insertCell(1);
        incomeCell.textContent = formatCurrency(item.incomeExpectedAmount);
        
        const expenseCell = row.insertCell(2);
        expenseCell.textContent = formatCurrency(Math.abs(item.expensesExpectedAmount));
        
        const savingCell = row.insertCell(3);
        savingCell.textContent = formatCurrency(item.savingExpectedAmount);
        savingCell.className = item.savingExpectedAmount >= 0 ? 'positive' : 'negative';
        
        const balanceCell = row.insertCell(4);
        balanceCell.textContent = formatCurrency(item.balanceExpectedAmount);
    });
}

