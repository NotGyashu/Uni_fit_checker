import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TextInput({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  required = true,
  error,
  helpText,
  autoComplete,
  inputMode,
  maxLength,
  icon,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const showFloatingLabel = isFocused || hasValue;
  
  return (
    <div className="relative">
      {/* Label */}
      <motion.label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 z-10
          ${showFloatingLabel
            ? 'top-1 text-xs font-medium'
            : 'top-1/2 -translate-y-1/2 text-base'
          }
          ${isFocused ? 'text-primary-600' : error ? 'text-red-500' : 'text-gray-500'}
        `}
        animate={{
          top: showFloatingLabel ? 4 : '50%',
          fontSize: showFloatingLabel ? 12 : 16,
          y: showFloatingLabel ? 0 : '-50%',
        }}
        transition={{ duration: 0.2 }}
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </motion.label>
      
      {/* Input container */}
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        
        <motion.input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFocused ? placeholder : ''}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          className={`
            w-full px-4 pt-6 pb-2 border-2 rounded-xl outline-none
            transition-all duration-200
            ${icon ? 'pl-12' : ''}
            ${error
              ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
            }
          `}
          animate={{
            borderColor: error ? '#FCA5A5' : isFocused ? '#6366F1' : '#E5E7EB',
          }}
        />
        
        {/* Focus underline effect */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-primary-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: isFocused ? '100%' : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      {/* Help text or error */}
      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.p>
        ) : helpText ? (
          <motion.p
            key="help"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-1.5 text-sm text-gray-500"
          >
            {helpText}
          </motion.p>
        ) : null}
      </AnimatePresence>
      
      {/* Character count */}
      {maxLength && (
        <span className="absolute right-3 bottom-2 text-xs text-gray-400">
          {value?.length || 0}/{maxLength}
        </span>
      )}
    </div>
  );
}
