// Environment configuration
// In production, these would come from environment variables
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  tokenKey: 'hms_auth_token',
  userKey: 'hms_user',
};
