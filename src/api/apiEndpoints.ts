export const ENDPOINTS = {
    USER_AUTH_BASE: '/api/auth/User',
    COMPANY_LIST: '/api/v1/Company/all',
    COMPANY: '/api/v1/Company',
    COMPANY_ROLE: '/api/v1/CompanyRole',
    COMPANY_FEATURE: '/api/v1/CompanyFeature',
    COMPANY_SHARE: '/api/v1/CompanyShare',
    FINANCIAL_YEAR: '/api/v1/FinancialYear',
    PRODUCT: '/api/v1/Product',
    PRODUCT_SELECT: '/api/v1/Product/company',
    LEDGER: '/api/v1/Ledger',
    LEDGER_SELECT: '/api/v1/Ledger/company',
    TAX: '/api/v1/Tax',
    TRANSACTION: '/api/v1/Transaction',
    JOURNAL_ENTRY: '/api/v1/JournalEntry',
    // PhonePe Payment endpoints
    PHONEPE_AUTH: '/api/v1/Payment/phonepe/auth',
    PHONEPE_CREATE_PAYMENT: '/api/v1/Payment/phonepe/create',
    PHONEPE_CHECK_STATUS: '/api/v1/Payment/phonepe/status',
    // Company Recharge endpoints
    COMPANY_RECHARGE: '/api/v1/CompanyRecharge',
    LEDGER_REPORT: '/api/v2/reports/ledger',
    TRANSACTION_REPORT: '/api/v2/reports/transactions',
    STOCK_REPORT: '/api/v2/reports/stock',
    TRANSACTION_PRINT: '/api/v2/reports/transaction-print',
    DAYBOOK_REPORT: '/api/v2/reports/daybook',
    CURRENT_ASSETS_REPORT: '/api/v2/reports/current-assets',
    CURRENT_LIABILITIES_REPORT: '/api/v2/reports/current-liabilities',
    SALES_REGISTER_REPORT: '/api/v2/reports/sales-register',
    PURCHASE_REGISTER_REPORT: '/api/v2/reports/purchase-register',
    GSTR_REPORT: '/api/v2/reports/gst',
    // Export Migration endpoints
    EXPORT_MIGRATION: '/api/v1/ExportMigration',
    // Import Migration endpoints
    IMPORT_MIGRATION: '/api/v1/ImportMigration',
    // AI Search endpoint
    AI_SEARCH: '/api/search',
} as const;

export type EndpointKey = keyof typeof ENDPOINTS;