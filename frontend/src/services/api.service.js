import { APP_CONSTANTS } from '../config/app.constants.js';

/**
 * API Service Layer - Handle all API communications
 */

/**
 * Generic API call function
 */
const apiCall = async (endpoint, options = {}) => {
  const url = `${APP_CONSTANTS.API.BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = { ...defaultOptions, ...options };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('API Call Error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send contact form submission to backend
 */
export const contactService = {
  sendEmail: async (formData) => {
    return apiCall(APP_CONSTANTS.API.ENDPOINTS.CONTACT, {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  },
};

/**
 * Export generic apiCall for other services
 */
export { apiCall };
