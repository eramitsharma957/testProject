// Financial data from the provided JSON
const financialData = {
  "referenceId": "33112ef2-6d2d-435b-bf44-803c218e5f41",
  "trackingId": "CRIF1190319553",
  "analysisId": "f92cefb5-06cc-41f9-8021-0730c12585d9",
  "status": "COMPLETED",
  "timestamp": "2025-08-11T08:25:27.474Z",
  "data": {
    "analytics": {
      "consumer": {
        "base": {
          "subject": {
            "subjectId": "8934948096@finvu",
            "dataPeriod": {
              "startDate": "2024-08-11",
              "endDate": "2025-08-11",
              "daysCount": 366,
              "fullMonthCount": 11
            },
            "kpi": {
              "countriesCount": 1,
              "providersCount": 1,
              "accountsCount": 1,
              "significantAccountsCount": 1,
              "balance": {
                "totalBalanceAmount": 6920.7,
                "averageBalanceAmount": 7421.83,
                "medianBalanceAmount": 1390.05,
                "minBalanceAmount": 0.0,
                "maxBalanceAmount": 110377.3
              },
              "periodTransactionsCount": {
                "total": 1015,
                "income": 617,
                "expenses": 398
              },
              "monthlyTransactionsCount": {
                "total": 83,
                "income": 51,
                "expenses": 33
              }
            },
            "connections": [
              {
                "connectionId": "PUNJAB NATIONAL BANK",
                "dataPeriod": {
                  "startDate": "2024-08-11",
                  "endDate": "2025-08-11",
                  "daysCount": 366,
                  "fullMonthCount": 11
                },
                "kpi": {
                  "accountsCount": 1,
                  "significantAccountsCount": 1,
                  "maximumSignificanceIndex": 5,
                  "balance": {
                    "totalBalanceAmount": 6920.7,
                    "averageBalanceAmount": 7421.83,
                    "medianBalanceAmount": 1390.05,
                    "minBalanceAmount": 0.0,
                    "maxBalanceAmount": 110377.3
                  },
                  "periodTransactionsCount": {
                    "total": 1015,
                    "income": 617,
                    "expenses": 398
                  },
                  "monthlyTransactionsCount": {
                    "total": 83,
                    "income": 51,
                    "expenses": 33
                  }
                },
                "accounts": [
                  {
                    "accountId": "XXXXXXXXXXXX1789-null",
                    "warnings": {
                      "withoutTransactions": false
                    },
                    "dataPeriod": {
                      "startDate": "2024-08-11",
                      "endDate": "2025-08-11",
                      "daysCount": 366,
                      "fullMonthCount": 11
                    },
                    "kpi": {
                      "balance": {
                        "totalBalanceAmount": 6920.7,
                        "averageBalanceAmount": 7421.83,
                        "medianBalanceAmount": 1390.05,
                        "minBalanceAmount": 0.0,
                        "maxBalanceAmount": 110377.3
                      },
                      "periodTransactionsCount": {
                        "total": 1015,
                        "income": 617,
                        "expenses": 398
                      },
                      "monthlyTransactionsCount": {
                        "total": 83,
                        "income": 51,
                        "expenses": 33
                      },
                      "significanceIndex": 5,
                      "newestTransactionDays": 1,
                      "oldestTransactionDays": 365,
                      "overdraft": {
                        "flagCreditLimit": false
                      }
                    }
                  }
                ]
              }
            ]
          }
        },
        "identity": {
          "verification": "none",
          "soleTrader": false
        },
        "cashFlow": {
          "monthlyAnalysis": [
            {
              "month": "2025-08",
              "fullMonth": false,
              "incomeAmount": 9442.03,
              "incomeByCategory": [
                {
                  "code": "RE_17",
                  "amount": 420.0,
                  "count": 2
                },
                {
                  "code": "RE_07",
                  "amount": 6022.03,
                  "count": 13
                },
                {
                  "code": "II_00",
                  "amount": 3000.0,
                  "count": 1
                }
              ],
              "expensesAmount": -29677.9,
              "expensesByCategory": [
                {
                  "code": "ZZ_99",
                  "amount": -1000.0,
                  "count": 1
                },
                {
                  "code": "BL_02",
                  "amount": -593.9,
                  "count": 2
                },
                {
                  "code": "HE_01",
                  "amount": -3000.0,
                  "count": 1
                },
                {
                  "code": "LO_03",
                  "amount": -4322.0,
                  "count": 1
                },
                {
                  "code": "OO_03",
                  "amount": -20535.0,
                  "count": 23
                },
                {
                  "code": "SH_03",
                  "amount": -227.0,
                  "count": 1
                }
              ],
              "savingAmount": -20235.87,
              "savingRatio": -2.14,
              "incomeExpensesRatio": 0.32,
              "overdraft": {
                "balanceBelowZeroDays": 0
              },
              "balance": {
                "openingBalanceAmount": 27156.57,
                "closingBalanceAmount": 6920.7,
                "averageBalanceAmount": 14878.53,
                "medianBalanceAmount": 15755.7,
                "minimumBalanceAmount": 6920.7,
                "maximumBalanceAmount": 22186.57
              }
            },
            {
              "month": "2025-07",
              "fullMonth": true,
              "incomeAmount": 63430.21,
              "incomeByCategory": [
                {
                  "code": "RE_17",
                  "amount": 56125.0,
                  "count": 12
                },
                {
                  "code": "RE_07",
                  "amount": 6671.21,
                  "count": 18
                },
                {
                  "code": "RE_11",
                  "amount": 5.0,
                  "count": 1
                },
                {
                  "code": "RE_25",
                  "amount": 15.0,
                  "count": 1
                },
                {
                  "code": "SH_03",
                  "amount": 269.0,
                  "count": 1
                },
                {
                  "code": "RE_20",
                  "amount": 345.0,
                  "count": 3
                }
              ],
              "expensesAmount": -36273.64,
              "expensesByCategory": [
                {
                  "code": "BL_02",
                  "amount": -302.0,
                  "count": 1
                },
                {
                  "code": "HE_02",
                  "amount": -30.0,
                  "count": 1
                },
                {
                  "code": "OO_06",
                  "amount": -150.0,
                  "count": 1
                },
                {
                  "code": "LO_03",
                  "amount": -5352.0,
                  "count": 3
                },
                {
                  "code": "OO_03",
                  "amount": -29196.0,
                  "count": 13
                },
                {
                  "code": "TF_01",
                  "amount": -17.7,
                  "count": 1
                },
                {
                  "code": "HF_07",
                  "amount": -910.0,
                  "count": 2
                },
                {
                  "code": "TF_02",
                  "amount": -315.94,
                  "count": 2
                }
              ],
              "savingAmount": 27156.57,
              "savingRatio": 0.43,
              "incomeExpensesRatio": 1.75,
              "overdraft": {
                "balanceBelowZeroDays": 3,
                "averageBalanceBelowZeroAmount": 0.0
              },
              "balance": {
                "openingBalanceAmount": 0.0,
                "closingBalanceAmount": 27156.57,
                "averageBalanceAmount": 16342.6,
                "medianBalanceAmount": 17404.36,
                "minimumBalanceAmount": 0.0,
                "maximumBalanceAmount": 28404.36
              }
            }
          ],
          "periodAnalysis": {
            "incomeAmount": {
              "total": 1062726.24,
              "average": 88560.52,
              "median": 63430.21,
              "minimum": 9442.03,
              "maximum": 223669.0,
              "consistency": 74800.13
            },
            "incomeByCategory": [
              {
                "code": "ZZ_98",
                "amount": {
                  "total": 10.0,
                  "average": 0.83,
                  "median": 10.0,
                  "stability": 1.0
                },
                "count": {
                  "total": 1,
                  "average": 0.08,
                  "median": 1.0,
                  "regularity": 0.09
                }
              },
              {
                "code": "RE_17",
                "amount": {
                  "total": 603815.0,
                  "average": 50317.92,
                  "median": 22665.0,
                  "stability": 0.49
                },
                "count": {
                  "total": 307,
                  "average": 25.58,
                  "median": 17.0,
                  "regularity": 1.0
                }
              },
              {
                "code": "RE_07",
                "amount": {
                  "total": 363628.24,
                  "average": 30302.35,
                  "median": 9830.0,
                  "stability": 0.45
                },
                "count": {
                  "total": 191,
                  "average": 15.92,
                  "median": 13.0,
                  "regularity": 1.0
                }
              }
            ],
            "expensesAmount": {
              "total": -1061047.94,
              "average": -88420.66,
              "median": -37800.7,
              "minimum": -226026.0,
              "maximum": -16112.0,
              "consistency": 73166.75
            },
            "expensesByCategory": [
              {
                "code": "ZZ_99",
                "amount": {
                  "total": -52153.0,
                  "average": -4346.08,
                  "median": -1000.0,
                  "stability": 0.37
                },
                "count": {
                  "total": 25,
                  "average": 2.08,
                  "median": 1.0,
                  "regularity": 0.64
                }
              },
              {
                "code": "OO_03",
                "amount": {
                  "total": -828413.0,
                  "average": -69034.42,
                  "median": -60458.0,
                  "stability": 0.55
                },
                "count": {
                  "total": 211,
                  "average": 17.58,
                  "median": 21.0,
                  "regularity": 0.82
                }
              }
            ],
            "savingAmount": {
              "total": 1678.3,
              "average": 139.86,
              "median": -529.0
            },
            "savingRatio": 0.0,
            "incomeExpensesRatio": 1.0,
            "monthsWithNegativeSavingCount": 8
          },
          "insights": {
            "recurringIncomes": {
              "data": [
                {
                  "descriptionSource": "UPICRUMANATHPUNBUMANATHMAURYABLU",
                  "monthlyAverageAmount": 20900.0,
                  "matchedTransactionsCount": 5,
                  "averageGapDays": 13,
                  "category": "RE_17",
                  "consistency": 10923.96,
                  "longevity": 3,
                  "fluctuationDays": 11,
                  "recurringOwner": {
                    "name": "umanath umanathmauryabl",
                    "source": "creditorName"
                  }
                },
                {
                  "descriptionSource": "NEFTYESBNRESILIENT INNOVATIONS",
                  "monthlyAverageAmount": 4923.5,
                  "matchedTransactionsCount": 39,
                  "averageGapDays": 4,
                  "category": "RE_17",
                  "consistency": 2448.09,
                  "longevity": 6,
                  "fluctuationDays": 28,
                  "recurringOwner": {
                    "name": "r e s i l i e n t   i n n o v a t i o n s",
                    "source": "creditorName"
                  }
                }
              ],
              "totalAmount": 26741.5
            },
            "bestAccountDirectDebit": {
              "accountId": "XXXXXXXXXXXX1789-null",
              "day": 19,
              "amount": 14837.16
            },
            "expensesRunwayMonths": 0.08,
            "currentMonth": {
              "month": "2025-08",
              "income": {
                "expectedAmount": 88560.52,
                "actualAmount": 9442.03
              },
              "expenses": {
                "expectedAmount": -88420.66,
                "actualAmount": -29677.9
              },
              "saving": {
                "expectedAmount": 139.86,
                "actualAmount": -20235.87
              }
            },
            "forecast": [
              {
                "month": "2025-09",
                "incomeExpectedAmount": 6981.09,
                "expensesExpectedAmount": -230.0,
                "savingExpectedAmount": 6751.09,
                "balanceExpectedAmount": 16642.69
              },
              {
                "month": "2025-10",
                "incomeExpectedAmount": 0.0,
                "expensesExpectedAmount": 0.0,
                "savingExpectedAmount": 0.0,
                "balanceExpectedAmount": 18033.68
              },
              {
                "month": "2025-11",
                "incomeExpectedAmount": 0.0,
                "expensesExpectedAmount": 0.0,
                "savingExpectedAmount": 0.0,
                "balanceExpectedAmount": 19424.67
              }
            ],
            "monthlyAffordableAmount": 0.0
          }
        },
        "score": {
          "transactionScore": 671,
          "area": "Medium",
          "tranche": 3
        }
      }
    }
  }
};

// Category mapping for better readability
const categoryMapping = {
  "RE_17": "Regular Income",
  "RE_07": "Salary",
  "II_00": "Investment Income",
  "ZZ_99": "Miscellaneous Expense",
  "BL_02": "Loan Payment",
  "HE_01": "Health Expense",
  "LO_03": "Rent Payment",
  "OO_03": "Other Expenses",
  "SH_03": "Shopping",
  "RE_11": "Pension",
  "RE_25": "Other Income",
  "SH_00": "Retail Shopping",
  "HF_10": "Family Income",
  "TF_01": "Transfer Out",
  "HF_07": "Family Expense",
  "TF_02": "Bank Charges",
  "BL_01": "Loan Repayment",
  "BL_00": "Mortgage",
  "HE_02": "Medical Expense",
  "OO_06": "Subscription",
  "FA_01": "Financial Asset",
  "RE_20": "Bonus",
  "TF_05": "Transfer In",
  "LO_05": "Property Income",
  "II_03": "Interest Income",
  "TR_07": "Travel Expense"
};

// Color schemes for charts
const colorSchemes = {
  income: [
    'rgba(75, 192, 192, 0.7)',
    'rgba(54, 162, 235, 0.7)',
    'rgba(153, 102, 255, 0.7)',
    'rgba(255, 159, 64, 0.7)',
    'rgba(255, 99, 132, 0.7)',
    'rgba(255, 206, 86, 0.7)',
    'rgba(231, 233, 237, 0.7)',
    'rgba(75, 192, 192, 0.7)',
    'rgba(54, 162, 235, 0.7)'
  ],
  expense: [
    'rgba(255, 99, 132, 0.7)',
    'rgba(255, 159, 64, 0.7)',
    'rgba(255, 206, 86, 0.7)',
    'rgba(75, 192, 192, 0.7)',
    'rgba(54, 162, 235, 0.7)',
    'rgba(153, 102, 255, 0.7)',
    'rgba(231, 233, 237, 0.7)',
    'rgba(255, 99, 132, 0.7)',
    'rgba(255, 159, 64, 0.7)'
  ]
};

// Helper function to format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
}

// Helper function to get category name from code
function getCategoryName(code) {
  return categoryMapping[code] || code;
}

// Extract monthly data for charts
function getMonthlyData() {
  const monthlyData = financialData.data.analytics.consumer.cashFlow.monthlyAnalysis;
  
  const months = monthlyData.map(item => {
    const [year, month] = item.month.split('-');
    return `${getMonthName(parseInt(month))} ${year}`;
  });
  
  const incomeData = monthlyData.map(item => item.incomeAmount);
  const expenseData = monthlyData.map(item => Math.abs(item.expensesAmount));
  const savingsData = monthlyData.map(item => item.savingAmount);
  
  return {
    months: months.reverse(),
    income: incomeData.reverse(),
    expense: expenseData.reverse(),
    savings: savingsData.reverse()
  };
}

// Helper function to get month name
function getMonthName(monthNumber) {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return months[monthNumber - 1];
}

// Get income by category data
function getIncomeByCategoryData() {
  const incomeByCategory = financialData.data.analytics.consumer.cashFlow.periodAnalysis.incomeByCategory;
  
  const categories = incomeByCategory.map(item => getCategoryName(item.code));
  const amounts = incomeByCategory.map(item => item.amount.total);
  
  return {
    categories,
    amounts
  };
}

// Get expense by category data
function getExpenseByCategoryData() {
  const expenseByCategory = financialData.data.analytics.consumer.cashFlow.periodAnalysis.expensesByCategory;
  
  const categories = expenseByCategory.map(item => getCategoryName(item.code));
  const amounts = expenseByCategory.map(item => Math.abs(item.amount.total));
  
  return {
    categories,
    amounts
  };
}

// Get forecast data
function getForecastData() {
  const forecast = financialData.data.analytics.consumer.cashFlow.insights.forecast;
  
  const months = forecast.map(item => {
    const [year, month] = item.month.split('-');
    return `${getMonthName(parseInt(month))} ${year}`;
  });
  
  const incomeData = forecast.map(item => item.incomeExpectedAmount);
  const expenseData = forecast.map(item => Math.abs(item.expensesExpectedAmount));
  const savingsData = forecast.map(item => item.savingExpectedAmount);
  const balanceData = forecast.map(item => item.balanceExpectedAmount);
  
  return {
    months,
    income: incomeData,
    expense: expenseData,
    savings: savingsData,
    balance: balanceData
  };
}

// Get recurring income data
function getRecurringIncomeData() {
  return financialData.data.analytics.consumer.cashFlow.insights.recurringIncomes.data;
}

// Get transaction data
function getTransactionData() {
  const transactions = financialData.data.categorizedTransactions[0].transactions;
  return transactions.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));
}

// Get monthly analysis for a specific month
function getMonthlyAnalysis(monthYear) {
  return financialData.data.analytics.consumer.cashFlow.monthlyAnalysis.find(item => item.month === monthYear);
}

// Get all available months
function getAllMonths() {
  return financialData.data.analytics.consumer.cashFlow.monthlyAnalysis.map(item => item.month);
}

