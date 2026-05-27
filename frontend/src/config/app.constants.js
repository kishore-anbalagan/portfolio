// Application configuration and constants
export const APP_CONSTANTS = {
  // API Configuration
  API: {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    TIMEOUT: 10000,
    ENDPOINTS: {
      CONTACT: '/api/contact',
    },
  },
  
  // Animation Configuration
  ANIMATION: {
    DURATION: 1000,
    DELAY: 0.2,
  },
  
  // Form Messages
  FORM: {
    MESSAGES: {
      LOADING: 'Sending...',
      SUCCESS: 'Message sent successfully!',
      ERROR: 'Failed to send message. Please try again.',
      VALIDATION_ERROR: 'Please fill in all fields correctly.',
    },
    // Form Validation Rules
    VALIDATION: {
      NAME_MIN_LENGTH: 2,
      NAME_MAX_LENGTH: 50,
      EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      MESSAGE_MIN_LENGTH: 10,
      MESSAGE_MAX_LENGTH: 1000,
    },
  },
  
  // Theme Configuration
  THEME: {
    LIGHT: 'light',
    DARK: 'dark',
    STORAGE_KEY: 'portfolio_theme',
  },
  
  // Responsive Breakpoints
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px',
  },
  
  // Local Storage Keys
  STORAGE: {
    THEME: 'portfolio_theme',
    USER_DATA: 'portfolio_user_data',
  },
};
