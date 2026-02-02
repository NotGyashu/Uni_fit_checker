import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import SingleSelect from '../components/inputs/SingleSelect';
import { 
  DollarSign, Wallet, CreditCard, Gem, Trophy, Target,
  Home, Building, Building2, HelpCircle, Lightbulb, Sparkles
} from 'lucide-react';

const budgetOptions = [
  { value: 'below_10k', label: 'Less than $10,000/year', icon: DollarSign, description: 'Tuition-free programs, full scholarships' },
  { value: '10k-30k', label: '$10,000 - $30,000/year', icon: Wallet, description: 'Affordable programs, partial scholarships' },
  { value: '30k-50k', label: '$30,000 - $50,000/year', icon: CreditCard, description: 'Mid-range options, public universities' },
  { value: '50k-70k', label: '$50,000 - $70,000/year', icon: Gem, description: 'Premium programs, top public schools' },
  { value: 'above_70k', label: 'Above $70,000/year', icon: Trophy, description: 'Elite private universities' },
  { value: 'no_constraint', label: 'No budget constraint / Seeking scholarships', icon: Target, description: 'Focus on best fit, will apply for aid' },
];

const campusSizeOptions = [
  { value: 'small', label: 'Small (Under 5,000 students)', icon: Home, description: 'Intimate community, personalized attention' },
  { value: 'medium', label: 'Medium (5,000-15,000 students)', icon: Building, description: 'Balanced environment, good mix of resources' },
  { value: 'large', label: 'Large (15,000+ students)', icon: Building2, description: 'Diverse, vibrant campus with many opportunities' },
  { value: 'no_preference', label: 'No preference', icon: HelpCircle, description: 'Open to any campus size' },
];

export default function Step3_RealityCheck() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError } = useFieldValidation();
  const { budget, campusSize, destinations } = state.answers;
  
  const handleBudgetChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'budget', value },
    });
  };
  
  const handleCampusSizeChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'campusSize', value },
    });
  };
  
  const isLowBudget = ['below_10k', '10k-30k'].includes(budget);
  const isHighBudget = ['above_70k', 'no_constraint'].includes(budget);
  const hasUSA = destinations?.includes('usa');
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-hot-100 to-cold-100 text-hot-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Step 3 of 6
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Let's talk practical
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Your budget and preferences help us find the perfect fit
        </motion.p>
      </div>
      
      {/* Budget */}
      <SingleSelect
        questionId="budget"
        question="What's your annual budget?"
        subtitle="Include tuition and living expenses"
        options={budgetOptions}
        value={budget}
        onChange={handleBudgetChange}
        columns={2}
        error={getError('budget')}
      />
      
      {/* Budget-related messages */}
      <AnimatePresence>
        {isLowBudget && hasUSA && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-hot-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-hot-400 to-hot-500 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Budget-smart tip!</p>
                <p className="text-sm text-gray-600 mt-1">
                  With this budget, we'll focus on US public universities with strong financial aid,
                  community college transfer pathways, and scholarship opportunities.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        
        {isHighBudget && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-cold-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-500 to-hot-500 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Full range of options!</p>
                <p className="text-sm text-gray-600 mt-1">
                  With your flexibility, we can recommend the best-fit universities regardless of cost.
                  We'll still highlight scholarship opportunities to maximize value!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Campus Size */}
      <AnimatePresence>
        {budget && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <SingleSelect
              questionId="campus-size"
              question="What campus size do you prefer?"
              subtitle="Each has its own unique atmosphere"
              options={campusSizeOptions}
              value={campusSize}
              onChange={handleCampusSizeChange}
              columns={2}
              error={getError('campusSize')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
