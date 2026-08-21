// Flip VITE_USE_MOCK=false once the backend proxy is running with a real
// LTA_ACCOUNT_KEY — every service function switches source with no code change.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export const API_BASE = import.meta.env.VITE_API_BASE || '/api';
