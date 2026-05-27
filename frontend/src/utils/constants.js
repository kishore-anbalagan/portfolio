// Application constants
export const CONSTANTS = {
  // API
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  
  // Animation timings
  ANIMATION_DURATION: 1000,
  ANIMATION_DELAY: 0.2,
  
  // Form messages
  FORM_MESSAGES: {
    LOADING: 'Sending...',
    SUCCESS: 'Message sent successfully!',
    ERROR: 'Failed to send message. Please try again.',
    VALIDATION_ERROR: 'Please fill in all fields correctly.',
  },
  
  // Validation rules
  VALIDATION: {
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 50,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MESSAGE_MIN_LENGTH: 10,
    MESSAGE_MAX_LENGTH: 1000,
  },
  
  // Themes
  THEMES: {
    LIGHT: 'light',
    DARK: 'dark',
  },
  
  // Breakpoints
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px',
  },
  
  // Local storage keys
  STORAGE_KEYS: {
    THEME: 'portfolio_theme',
    USER_DATA: 'portfolio_user_data',
  },
};
