import { CONSTANTS } from './constants.js';

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  return CONSTANTS.VALIDATION.EMAIL_REGEX.test(email);
};

/**
 * Validate name
 */
export const validateName = (name) => {
  const trimmedName = name.trim();
  return (
    trimmedName.length >= CONSTANTS.VALIDATION.NAME_MIN_LENGTH &&
    trimmedName.length <= CONSTANTS.VALIDATION.NAME_MAX_LENGTH &&
    /^[a-zA-Z\s'-]+$/.test(trimmedName)
  );
};

/**
 * Validate message
 */
export const validateMessage = (message) => {
  const trimmedMessage = message.trim();
  return (
    trimmedMessage.length >= CONSTANTS.VALIDATION.MESSAGE_MIN_LENGTH &&
    trimmedMessage.length <= CONSTANTS.VALIDATION.MESSAGE_MAX_LENGTH
  );
};

/**
 * Validate entire contact form
 */
export const validateContactForm = (formData) => {
  const errors = {};

  if (!formData.name) {
    errors.name = 'Name is required';
  } else if (!validateName(formData.name)) {
    errors.name = `Name must be between ${CONSTANTS.VALIDATION.NAME_MIN_LENGTH} and ${CONSTANTS.VALIDATION.NAME_MAX_LENGTH} characters`;
  }

  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.message) {
    errors.message = 'Message is required';
  } else if (!validateMessage(formData.message)) {
    errors.message = `Message must be between ${CONSTANTS.VALIDATION.MESSAGE_MIN_LENGTH} and ${CONSTANTS.VALIDATION.MESSAGE_MAX_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitize input to prevent XSS
 */
export const sanitizeInput = (input) => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};
