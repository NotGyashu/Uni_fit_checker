import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import SingleSelect from '../components/inputs/SingleSelect';
import {
  Rocket, Send, User, Mail, Phone, Clock, CheckCircle, AlertCircle,
  Calendar, Sparkles, Trophy, Star, Gift, ChevronRight, Building2
} from 'lucide-react';

const timelineOptions = [
  { value: '2024', label: 'Fall 2024', icon: Rocket, description: 'Starting very soon!' },
  { value: '2025', label: 'Fall 2025', icon: Calendar, description: 'Next academic year' },
  { value: '2026', label: 'Fall 2026', icon: Clock, description: 'Planning ahead' },
  { value: 'unsure', label: 'Not sure yet', icon: AlertCircle, description: 'Still exploring options' },
];

const previewData = {
  stats: [
    { label: 'Universities Matching', value: '15+', icon: Building2 },
    { label: 'Scholarship Opportunities', value: '$50k+', icon: Gift },
    { label: 'Profile Strength', icon: Star },
  ],
};

export default function Step6_ContactInfo() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError, touchField } = useFieldValidation();
  const { answers, profileStrength = 0 } = state;
  const [focusedField, setFocusedField] = useState(null);
  
  const handleChange = (field) => (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field, value },
    });
  };
  
  const handleInputChange = (field) => (e) => {
    handleChange(field)(e.target.value);
  };
  
  const handleBlur = (field) => () => {
    touchField(field);
    setFocusedField(null);
  };
  
  const handleFocus = (field) => () => {
    setFocusedField(field);
  };
  
  const getInputStyles = (field) => {
    const error = getError(field);
    const isFocused = focusedField === field;
    
    return `
      w-full px-5 py-4 pl-14 rounded-2xl 
      bg-white/70 backdrop-blur-md
      border-2 transition-all duration-300
      text-gray-800 placeholder-gray-400
      font-body text-base
      ${error 
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' 
        : isFocused 
          ? 'border-cold-400 ring-4 ring-cold-500/20' 
          : 'border-white/50 hover:border-cold-300'
      }
      focus:outline-none focus:ring-4
    `;
  };
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-hot-100 to-cold-100 text-hot-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Final Step!
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Almost there! Let's stay connected
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Get your personalized university recommendations delivered instantly
        </motion.p>
      </div>
      
      {/* Results Preview Card */}
      <motion.div
        className="p-6 glass-card rounded-3xl border border-cold-200 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cold-500/20 to-transparent rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-hot-500/20 to-transparent rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cold-500 to-hot-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-gray-800">Your Results are Ready!</h3>
              <p className="text-sm text-gray-500">Based on your unique profile</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {previewData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-3 rounded-2xl bg-white/60 backdrop-blur-sm text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br from-cold-100 to-hot-100 flex items-center justify-center">
                  {stat.icon && <stat.icon className="w-5 h-5 text-cold-600" />}
                </div>
                {stat.value ? (
                  <p className="text-lg font-display font-bold text-gray-800">{stat.value}</p>
                ) : (
                  <div className="flex justify-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i <= Math.ceil(profileStrength / 20) ? 'text-hot-500 fill-hot-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      
      {/* Contact Form */}
      <div className="space-y-5">
        {/* Full Name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label className="block text-sm font-display font-semibold text-gray-700 mb-2">
            Full Name <span className="text-hot-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-gradient-to-br from-cold-100 to-cold-200 flex items-center justify-center">
              <User className="w-4 h-4 text-cold-600" />
            </div>
            <input
              type="text"
              value={answers.fullName || ''}
              onChange={handleInputChange('fullName')}
              onFocus={handleFocus('fullName')}
              onBlur={handleBlur('fullName')}
              placeholder="Your full name"
              className={getInputStyles('fullName')}
            />
          </div>
          <AnimatePresence>
            {getError('fullName') && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 text-sm text-red-500 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                {getError('fullName')}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
        
        {/* Email */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <label className="block text-sm font-display font-semibold text-gray-700 mb-2">
            Email Address <span className="text-hot-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-gradient-to-br from-cold-100 to-cold-200 flex items-center justify-center">
              <Mail className="w-4 h-4 text-cold-600" />
            </div>
            <input
              type="email"
              value={answers.email || ''}
              onChange={handleInputChange('email')}
              onFocus={handleFocus('email')}
              onBlur={handleBlur('email')}
              placeholder="your.email@example.com"
              className={getInputStyles('email')}
            />
          </div>
          <AnimatePresence>
            {getError('email') && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 text-sm text-red-500 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                {getError('email')}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
        
        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <label className="block text-sm font-display font-semibold text-gray-700 mb-2">
            Phone Number <span className="text-hot-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-gradient-to-br from-cold-100 to-cold-200 flex items-center justify-center">
              <Phone className="w-4 h-4 text-cold-600" />
            </div>
            <input
              type="tel"
              value={answers.phone || ''}
              onChange={handleInputChange('phone')}
              onFocus={handleFocus('phone')}
              onBlur={handleBlur('phone')}
              placeholder="+1 (555) 000-0000"
              className={getInputStyles('phone')}
            />
          </div>
          <AnimatePresence>
            {getError('phone') && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 text-sm text-red-500 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                {getError('phone')}
              </motion.p>
            )}
          </AnimatePresence>
          <p className="mt-2 text-xs text-gray-400">
            We'll only text you with important updates about your university matches
          </p>
        </motion.div>
      </div>
      
      {/* Timeline Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <SingleSelect
          questionId="timeline"
          question="When do you plan to start your studies?"
          options={timelineOptions}
          value={answers.timeline}
          onChange={handleChange('timeline')}
          columns={2}
          required={false}
        />
      </motion.div>
      
      {/* Trust indicators */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 py-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {[
          { icon: CheckCircle, text: 'No spam, ever' },
          { icon: Gift, text: 'Free consultation' },
          { icon: Clock, text: 'Results in 2 mins' },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-2 text-sm text-gray-500"
          >
            <item.icon className="w-4 h-4 text-cold-500" />
            <span className="font-body">{item.text}</span>
          </div>
        ))}
      </motion.div>
      
      {/* CTA Button Preview */}
      <motion.div
        className="p-4 rounded-2xl bg-gradient-to-r from-hot-50 to-cold-50 border border-cold-200 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <Trophy className="w-5 h-5 text-hot-500" />
          <span className="font-body">
            <strong className="text-gray-800">Complete the form</strong> to unlock your personalized university matches!
          </span>
          <ChevronRight className="w-4 h-4 text-cold-500" />
        </div>
      </motion.div>
    </div>
  );
}
