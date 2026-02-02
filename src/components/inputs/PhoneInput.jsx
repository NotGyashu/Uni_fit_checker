import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Common country codes
const countryCodes = [
  { code: '+1', country: 'US/CA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+91', country: 'IN', flag: '🇮🇳' },
  { code: '+86', country: 'CN', flag: '🇨🇳' },
  { code: '+81', country: 'JP', flag: '🇯🇵' },
  { code: '+49', country: 'DE', flag: '🇩🇪' },
  { code: '+33', country: 'FR', flag: '🇫🇷' },
  { code: '+61', country: 'AU', flag: '🇦🇺' },
  { code: '+55', country: 'BR', flag: '🇧🇷' },
  { code: '+82', country: 'KR', flag: '🇰🇷' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+65', country: 'SG', flag: '🇸🇬' },
  { code: '+60', country: 'MY', flag: '🇲🇾' },
  { code: '+234', country: 'NG', flag: '🇳🇬' },
  { code: '+27', country: 'ZA', flag: '🇿🇦' },
];

export default function PhoneInput({
  id,
  label = 'Phone Number',
  value,
  onChange,
  required = true,
  error,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCode, setSelectedCode] = useState(countryCodes[2]); // Default to India
  const [phoneNumber, setPhoneNumber] = useState('');
  const dropdownRef = useRef(null);
  
  // Parse initial value
  useEffect(() => {
    if (value) {
      const match = value.match(/^(\+\d+)\s*(.*)$/);
      if (match) {
        const code = countryCodes.find((c) => c.code === match[1]);
        if (code) {
          setSelectedCode(code);
          setPhoneNumber(match[2]);
        }
      }
    }
  }, []);
  
  // Update combined value
  useEffect(() => {
    if (phoneNumber) {
      onChange(`${selectedCode.code} ${phoneNumber}`);
    } else {
      onChange('');
    }
  }, [selectedCode, phoneNumber]);
  
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const hasValue = phoneNumber.length > 0;
  
  return (
    <div className="relative">
      {/* Label */}
      <motion.label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 z-10
          ${isFocused || hasValue
            ? 'top-1 text-xs font-medium'
            : 'top-1/2 -translate-y-1/2 text-base'
          }
          ${isFocused ? 'text-primary-600' : error ? 'text-red-500' : 'text-gray-500'}
        `}
        style={{ left: '100px' }}
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </motion.label>
      
      <div className="flex">
        {/* Country code selector */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className={`
              h-full px-3 py-4 border-2 border-r-0 rounded-l-xl
              flex items-center gap-2 bg-gray-50
              transition-colors duration-200
              ${error ? 'border-red-300' : isFocused ? 'border-primary-500' : 'border-gray-200'}
            `}
          >
            <span className="text-xl">{selectedCode.flag}</span>
            <span className="text-sm font-medium text-gray-700">{selectedCode.code}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {/* Dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50 max-h-60 overflow-y-auto"
              >
                {countryCodes.map((code) => (
                  <button
                    key={code.code}
                    type="button"
                    onClick={() => {
                      setSelectedCode(code);
                      setShowDropdown(false);
                    }}
                    className={`
                      w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 text-left
                      ${selectedCode.code === code.code ? 'bg-primary-50' : ''}
                    `}
                  >
                    <span className="text-xl">{code.flag}</span>
                    <span className="font-medium">{code.code}</span>
                    <span className="text-gray-500 text-sm">{code.country}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Phone number input */}
        <input
          id={id}
          type="tel"
          inputMode="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value.replace(/[^\d\s-]/g, ''))}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFocused || hasValue ? '' : 'Phone Number'}
          className={`
            flex-1 px-4 pt-6 pb-2 border-2 rounded-r-xl outline-none
            transition-all duration-200
            ${error
              ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
            }
          `}
        />
      </div>
      
      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
