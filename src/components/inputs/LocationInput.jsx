import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Sample cities for suggestions
const popularCities = [
  { city: 'Mumbai', country: 'India', flag: '🇮🇳' },
  { city: 'Delhi', country: 'India', flag: '🇮🇳' },
  { city: 'Bangalore', country: 'India', flag: '🇮🇳' },
  { city: 'Chennai', country: 'India', flag: '🇮🇳' },
  { city: 'Kolkata', country: 'India', flag: '🇮🇳' },
  { city: 'Hyderabad', country: 'India', flag: '🇮🇳' },
  { city: 'Pune', country: 'India', flag: '🇮🇳' },
  { city: 'Dubai', country: 'UAE', flag: '🇦🇪' },
  { city: 'Singapore', country: 'Singapore', flag: '🇸🇬' },
  { city: 'London', country: 'UK', flag: '🇬🇧' },
  { city: 'New York', country: 'USA', flag: '🇺🇸' },
  { city: 'Los Angeles', country: 'USA', flag: '🇺🇸' },
  { city: 'Toronto', country: 'Canada', flag: '🇨🇦' },
  { city: 'Sydney', country: 'Australia', flag: '🇦🇺' },
  { city: 'Beijing', country: 'China', flag: '🇨🇳' },
  { city: 'Shanghai', country: 'China', flag: '🇨🇳' },
  { city: 'Hong Kong', country: 'Hong Kong', flag: '🇭🇰' },
  { city: 'Lagos', country: 'Nigeria', flag: '🇳🇬' },
  { city: 'Nairobi', country: 'Kenya', flag: '🇰🇪' },
  { city: 'Johannesburg', country: 'South Africa', flag: '🇿🇦' },
];

export default function LocationInput({
  id,
  label = 'Current Location',
  value,
  onChange,
  required = true,
  error,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  
  // Filter suggestions based on input
  useEffect(() => {
    if (value && value.length >= 2) {
      const filtered = popularCities.filter(
        (loc) =>
          loc.city.toLowerCase().includes(value.toLowerCase()) ||
          loc.country.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [value]);
  
  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleSelect = (location) => {
    onChange(`${location.city}, ${location.country}`);
    setShowSuggestions(false);
  };
  
  const hasValue = value && value.length > 0;
  
  return (
    <div className="relative" ref={containerRef}>
      {/* Label */}
      <motion.label
        htmlFor={id}
        className={`absolute left-12 pointer-events-none transition-all duration-200 z-10
          ${isFocused || hasValue
            ? 'top-1 text-xs font-medium'
            : 'top-1/2 -translate-y-1/2 text-base'
          }
          ${isFocused ? 'text-primary-600' : error ? 'text-red-500' : 'text-gray-500'}
        `}
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </motion.label>
      
      {/* Input */}
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </span>
        
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            setIsFocused(true);
            setShowSuggestions(true);
          }}
          onBlur={() => setIsFocused(false)}
          autoComplete="off"
          className={`
            w-full pl-12 pr-4 pt-6 pb-2 border-2 rounded-xl outline-none
            transition-all duration-200
            ${error
              ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
            }
          `}
        />
      </div>
      
      {/* Suggestions dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden"
          >
            {suggestions.map((location, index) => (
              <button
                key={`${location.city}-${location.country}`}
                type="button"
                onClick={() => handleSelect(location)}
                className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">{location.flag}</span>
                <div>
                  <span className="font-medium">{location.city}</span>
                  <span className="text-gray-500">, {location.country}</span>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Popular cities hint */}
      {isFocused && !hasValue && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2"
        >
          <p className="text-xs text-gray-500 mb-2">Popular cities:</p>
          <div className="flex flex-wrap gap-2">
            {popularCities.slice(0, 4).map((loc) => (
              <button
                key={loc.city}
                type="button"
                onClick={() => handleSelect(loc)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
              >
                {loc.flag} {loc.city}
              </button>
            ))}
          </div>
        </motion.div>
      )}
      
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
