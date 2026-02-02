import { useCallback } from 'react';
import { useFormContext } from '../context/FormContext';

// Validation rules
const validators = {
  required: (value) => {
    if (Array.isArray(value)) {
      return value.length > 0 ? null : 'This field is required';
    }
    if (typeof value === 'string') {
      return value.trim() ? null : 'This field is required';
    }
    return value !== null && value !== undefined ? null : 'This field is required';
  },
  
  email: (value) => {
    if (!value) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? null : 'Please enter a valid email address';
  },
  
  phone: (value) => {
    if (!value) return null;
    // Allow various phone formats with country codes
    const phoneRegex = /^[+]?[\d\s\-().]{8,20}$/;
    return phoneRegex.test(value) ? null : 'Please enter a valid phone number';
  },
  
  minLength: (min) => (value) => {
    if (!value) return null;
    return value.length >= min ? null : `Must be at least ${min} characters`;
  },
  
  minSelections: (min) => (value) => {
    if (!Array.isArray(value)) return null;
    return value.length >= min ? null : `Please select at least ${min} option(s)`;
  },
};

export function useFieldValidation() {
  const { state, dispatch, ActionTypes } = useFormContext();
  
  const validateField = useCallback((field, value, rules = []) => {
    for (const rule of rules) {
      let validator;
      let error;
      
      if (typeof rule === 'string') {
        validator = validators[rule];
        error = validator ? validator(value) : null;
      } else if (typeof rule === 'function') {
        error = rule(value);
      } else if (typeof rule === 'object' && rule.validator) {
        validator = validators[rule.validator];
        if (validator && typeof validator === 'function') {
          const fn = validator(rule.value);
          error = typeof fn === 'function' ? fn(value) : fn;
        }
      }
      
      if (error) {
        dispatch({
          type: ActionTypes.SET_VALIDATION_ERROR,
          payload: { field, error },
        });
        return false;
      }
    }
    
    dispatch({ type: ActionTypes.CLEAR_VALIDATION_ERROR, payload: field });
    return true;
  }, [dispatch, ActionTypes]);
  
  const validateStep = useCallback((step) => {
    const { answers } = state;
    let isValid = true;
    
    switch (step) {
      case 1:
        if (!validateField('educationLevel', answers.educationLevel, ['required'])) {
          isValid = false;
        }
        if (!validateField('gpa', answers.gpa, ['required'])) {
          isValid = false;
        }
        break;
      
      case 2:
        if (!validateField('fieldOfStudy', answers.fieldOfStudy, ['required'])) {
          isValid = false;
        }
        if (!validateField('destinations', answers.destinations, ['required', { validator: 'minSelections', value: 1 }])) {
          isValid = false;
        }
        break;
      
      case 3:
        if (!validateField('budget', answers.budget, ['required'])) {
          isValid = false;
        }
        if (!validateField('campusSize', answers.campusSize, ['required'])) {
          isValid = false;
        }
        break;
      
      case 4:
        // Conditional validation based on education level
        // Most fields in step 4 are optional
        break;
      
      case 5:
        // Optional selections, no required validation
        break;
      
      case 6:
        if (!validateField('fullName', answers.fullName, ['required', { validator: 'minLength', value: 2 }])) {
          isValid = false;
        }
        if (!validateField('email', answers.email, ['required', 'email'])) {
          isValid = false;
        }
        if (!validateField('phone', answers.phone, ['required', 'phone'])) {
          isValid = false;
        }
        break;
    }
    
    return isValid;
  }, [state, validateField]);
  
  const getError = useCallback((field) => {
    return state.validationErrors[field] || null;
  }, [state.validationErrors]);
  
  const clearError = useCallback((field) => {
    dispatch({ type: ActionTypes.CLEAR_VALIDATION_ERROR, payload: field });
  }, [dispatch, ActionTypes]);
  
  const clearAllErrors = useCallback(() => {
    dispatch({ type: ActionTypes.CLEAR_ALL_ERRORS });
  }, [dispatch, ActionTypes]);
  
  return {
    validateField,
    validateStep,
    getError,
    clearError,
    clearAllErrors,
    errors: state.validationErrors,
  };
}
