import { ENDPOINTS } from './apiEndpoints';

export const API_CONFIG = {
   
    AUTH_BASE_URL: 'https://auth.accountingonweb.com',
    READ_ERP_BASE_URL: 'https://readapi.accountingonweb.com',
    ERP_BASE_URL: 'https://erp.accountingonweb.com',
    ENDPOINTS,
} as const;


export const getUserApiUrl = (endpoint: string): string => {
    return `${API_CONFIG.AUTH_BASE_URL}${API_CONFIG.ENDPOINTS.USER_AUTH_BASE}${endpoint}`;
};


export const getErpApiUrl = (endpoint: string): string => {
    return `${API_CONFIG.ERP_BASE_URL}${endpoint}`;
};


export const getReadErpApiUrl = (endpoint: string): string => {
    return `${API_CONFIG.READ_ERP_BASE_URL}${endpoint}`;
};