import { motion, AnimatePresence } from 'framer-motion';
import { containerVariants, itemVariants, checkmarkVariants } from '../../utils/animations';
import { Check, AlertCircle, X } from 'lucide-react';

export default function MultiSelect({
  questionId,
  question,
  subtitle,
  options,
  value = [],
  onChange,
  columns = 'auto',
  required = true,
  minSelections = 1,
  maxSelections = null,
  error,
}) {
  const handleToggle = (optionValue) => {
    const currentSelections = value || [];
    
    if (currentSelections.includes(optionValue)) {
      // Remove selection
      onChange(currentSelections.filter((v) => v !== optionValue));
    } else {
      // Add selection if under max
      if (maxSelections && currentSelections.length >= maxSelections) {
        return;
      }
      onChange([...currentSelections, optionValue]);
    }
  };
  
  const gridClass = {
    'auto': 'grid-cols-1 sm:grid-cols-2',
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  }[columns] || 'grid-cols-1 sm:grid-cols-2';
  
  const selectionsCount = (value || []).length;
  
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
          <div className="flex items-center gap-2 mt-1">
            {subtitle && (
              <motion.p
                className="text-gray-500 text-sm font-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {subtitle}
              </motion.p>
            )}
            {maxSelections && (
              <motion.span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  selectionsCount >= maxSelections
                    ? 'bg-hot-100 text-hot-700'
                    : 'bg-cold-100 text-cold-700'
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {selectionsCount}/{maxSelections} selected
              </motion.span>
            )}
          </div>
        </div>
      )}
      
      {/* Options Grid */}
      <motion.div
        className={`grid gap-3 ${gridClass}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        role="group"
        aria-labelledby={`question-${questionId}`}
      >
        {options.map((option, index) => {
          const isSelected = (value || []).includes(option.value);
          const isDisabled = maxSelections && selectionsCount >= maxSelections && !isSelected;
          const IconComponent = option.icon;
          
          return (
            <motion.button
              key={option.value}
              type="button"
              variants={itemVariants}
              whileHover={!isDisabled ? { scale: 1.02 } : {}}
              whileTap={!isDisabled ? { scale: 0.98 } : {}}
              onClick={() => !isDisabled && handleToggle(option.value)}
              role="checkbox"
              aria-checked={isSelected}
              disabled={isDisabled}
              tabIndex={isDisabled ? -1 : 0}
              className={`
                relative p-4 rounded-2xl border text-left
                transition-all duration-300 outline-none backdrop-blur-sm
                ${isSelected
                  ? 'border-cold-400 shadow-card-selected'
                  : isDisabled
                    ? 'border-gray-100 opacity-50 cursor-not-allowed'
                    : 'border-white/50 hover:border-cold-200 hover:shadow-lg'
                }
              `}
              style={{
                background: isSelected 
                  ? 'linear-gradient(145deg, rgba(243, 232, 255, 0.9), rgba(254, 243, 199, 0.9))'
                  : isDisabled
                    ? 'rgba(240, 240, 240, 0.5)'
                    : 'rgba(255, 255, 255, 0.6)'
              }}
            >
              {/* Selection indicator */}
              <div
                className={`absolute top-3 right-3 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all
                  ${isSelected
                    ? 'bg-gradient-to-br from-cold-500 to-hot-500 border-cold-500'
                    : 'bg-white/60 border-gray-300'
                  }`}
              >
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Content */}
              <div className="flex items-center gap-3 pr-8">
                {IconComponent && (
                  <motion.div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                      ${isSelected 
                        ? 'bg-gradient-to-br from-cold-500 to-hot-500' 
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
      
      {/* Selection count indicator */}
      {selectionsCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2"
        >
          {(value || []).map((selectedValue) => {
            const selectedOption = options.find((o) => o.value === selectedValue);
            if (!selectedOption) return null;
            
            return (
              <motion.span
                key={selectedValue}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-cold-100 to-hot-100 text-gray-700 border border-cold-200"
              >
                {selectedOption.label}
                <button
                  type="button"
                  onClick={() => handleToggle(selectedValue)}
                  className="p-0.5 rounded-full hover:bg-white/50 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.span>
            );
          })}
        </motion.div>
      )}
      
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
