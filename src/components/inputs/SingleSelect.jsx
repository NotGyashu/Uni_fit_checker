import { motion, AnimatePresence } from 'framer-motion';
import { containerVariants, itemVariants, checkmarkVariants } from '../../utils/animations';
import { Check, AlertCircle } from 'lucide-react';

export default function SingleSelect({
  questionId,
  question,
  subtitle,
  options,
  value,
  onChange,
  columns = 'auto',
  allowDeselect = true,
  required = true,
  error,
}) {
  const handleSelect = (optionValue) => {
    if (value === optionValue && allowDeselect) {
      onChange(null);
    } else {
      onChange(optionValue);
    }
  };
  
  const gridClass = {
    'auto': 'grid-cols-1 sm:grid-cols-2',
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  }[columns] || 'grid-cols-1 sm:grid-cols-2';
  
  return (
    <div className="space-y-4">
      {/* Question */}
      {question && (
        <div className="mb-4">
          <motion.h2
            id={`question-${questionId}`}
            className="text-lg sm:text-xl font-display font-bold text-gray-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {question}
            {required && <span className="text-hot-500 ml-1">*</span>}
          </motion.h2>
          {subtitle && (
            <motion.p
              className="text-gray-500 text-sm mt-1 font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      )}
      
      {/* Options Grid */}
      <motion.div
        className={`grid gap-3 ${gridClass}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        role="radiogroup"
        aria-labelledby={`question-${questionId}`}
      >
        {options.map((option, index) => {
          const isSelected = value === option.value;
          const IconComponent = option.icon;
          
          return (
            <motion.button
              key={option.value}
              type="button"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(option.value)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              className={`
                relative p-4 rounded-2xl border text-left
                transition-all duration-300 outline-none backdrop-blur-sm
                ${isSelected
                  ? 'border-hot-400 shadow-card-selected'
                  : 'border-white/50 hover:border-hot-200 hover:shadow-lg'
                }
              `}
              style={{
                background: isSelected 
                  ? 'linear-gradient(145deg, rgba(254, 243, 199, 0.9), rgba(243, 232, 255, 0.9))'
                  : 'rgba(255, 255, 255, 0.6)'
              }}
            >
              {/* Selection indicator */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-br from-hot-500 to-cold-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Content */}
              <div className="flex items-center gap-3 pr-8">
                {IconComponent && (
                  <motion.div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                      ${isSelected 
                        ? 'bg-gradient-to-br from-hot-500 to-cold-500' 
                        : 'bg-gradient-to-br from-gray-100 to-gray-200'
                      }`}
                    animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <IconComponent className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                  </motion.div>
                )}
                <div>
                  <span className={`font-medium font-body ${isSelected ? 'text-gray-800' : 'text-gray-700'}`}>
                    {option.label}
                  </span>
                  {option.description && (
                    <p className="text-sm text-gray-500 mt-1">{option.description}</p>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
      
      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-500 text-sm flex items-center gap-1 font-body"
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
