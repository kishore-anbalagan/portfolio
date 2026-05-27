import { APP_CONSTANTS } from '../config/app.constants.js';

/**
 * Form Validation Module - All form validation rules
 */

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  return APP_CONSTANTS.FORM.VALIDATION.EMAIL_REGEX.test(email);
};

/**
 * Validate name format
 */
export const validateName = (name) => {
  const trimmedName = name.trim();
  return (
    trimmedName.length >= APP_CONSTANTS.FORM.VALIDATION.NAME_MIN_LENGTH &&
    trimmedName.length <= APP_CONSTANTS.FORM.VALIDATION.NAME_MAX_LENGTH &&
    /^[a-zA-Z\s'-]+$/.test(trimmedName)
  );
};

/**
 * Validate message content
 */
export const validateMessage = (message) => {
  const trimmedMessage = message.trim();
  return (
    trimmedMessage.length >= APP_CONSTANTS.FORM.VALIDATION.MESSAGE_MIN_LENGTH &&
    trimmedMessage.length <= APP_CONSTANTS.FORM.VALIDATION.MESSAGE_MAX_LENGTH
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
    errors.name = `Name must be between ${APP_CONSTANTS.FORM.VALIDATION.NAME_MIN_LENGTH} and ${APP_CONSTANTS.FORM.VALIDATION.NAME_MAX_LENGTH} characters`;
  }

  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.message) {
    errors.message = 'Message is required';
  } else if (!validateMessage(formData.message)) {
    errors.message = `Message must be between ${APP_CONSTANTS.FORM.VALIDATION.MESSAGE_MIN_LENGTH} and ${APP_CONSTANTS.FORM.VALIDATION.MESSAGE_MAX_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitize user input to prevent XSS attacks
 */
export const sanitizeInput = (input) => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};
