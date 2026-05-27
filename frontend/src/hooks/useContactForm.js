import { useState, useCallback } from 'react';
import { validateContactForm } from '../validators/form.validator';
import { contactService } from '../services/api.service';
import { APP_CONSTANTS } from '../config/app.constants';

/**
 * Custom hook for handling contact form submissions
 */
export const useContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // '', 'success', 'error'
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Validate form
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus('error');
      setMessage(APP_CONSTANTS.FORM.MESSAGES.VALIDATION_ERROR);
      return;
    }

    setLoading(true);
    setStatus('');
    setMessage(APP_CONSTANTS.FORM.MESSAGES.LOADING);

    try {
      const result = await contactService.sendEmail(formData);

      if (result.success) {
        setStatus('success');
        setMessage(APP_CONSTANTS.FORM.MESSAGES.SUCCESS);
        setFormData({ name: '', email: '', message: '' });
        setErrors({});

        // Auto-clear success message after 5 seconds
        setTimeout(() => {
          setMessage('');
          setStatus('');
        }, 5000);
      } else {
        setStatus('error');
        setMessage(APP_CONSTANTS.FORM.MESSAGES.ERROR);
      }
    } catch (error) {
      setStatus('error');
      setMessage(APP_CONSTANTS.FORM.MESSAGES.ERROR);
      console.error('Form submission error:', error);
    } finally {
      setLoading(false);
    }
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setStatus('');
    setMessage('');
  }, []);

  return {
    formData,
    handleChange,
    handleSubmit,
    loading,
    status,
    errors,
    message,
    resetForm,
  };
};
