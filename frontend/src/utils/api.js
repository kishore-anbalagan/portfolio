import { CONSTANTS } from './constants.js';

/**
 * API helper for making requests
 */
export const apiCall = async (endpoint, options = {}) => {
  const url = `${CONSTANTS.API_BASE_URL}${endpoint}`;
  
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
 * Send contact form email
 */
export const sendContactEmail = async (formData) => {
  return apiCall('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
};
