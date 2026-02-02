import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import SingleSelect from '../components/inputs/SingleSelect';
import MultiSelect from '../components/inputs/MultiSelect';
import { 
  Code, Settings, BarChart3, Stethoscope, Microscope, Atom, 
  Brain, BookOpen, Palette, Scale, Tv, HelpCircle,
  Globe, Lightbulb, DollarSign
} from 'lucide-react';

const fieldOfStudyOptions = [
  { value: 'engineering_cs', label: 'Engineering (CS, AI/ML, Data Science)', icon: Code },
  { value: 'engineering_other', label: 'Engineering (Mechanical, Electrical, Civil)', icon: Settings },
  { value: 'business', label: 'Business & Management (MBA, Finance)', icon: BarChart3 },
  { value: 'medicine', label: 'Medicine & Healthcare', icon: Stethoscope },
  { value: 'life_sciences', label: 'Life Sciences (Biology, Biotech)', icon: Microscope },
  { value: 'physical_sciences', label: 'Physical Sciences (Physics, Chemistry)', icon: Atom },
  { value: 'social_sciences', label: 'Social Sciences (Psychology, Economics)', icon: Brain },
  { value: 'arts_humanities', label: 'Arts & Humanities', icon: BookOpen },
  { value: 'design', label: 'Design & Creative Arts', icon: Palette },
  { value: 'law', label: 'Law & Legal Studies', icon: Scale },
  { value: 'media', label: 'Media & Communications', icon: Tv },
  { value: 'undecided', label: 'Other / Undecided', icon: HelpCircle },
];

const destinationOptions = [
  { value: 'usa', label: 'United States (USA)', icon: Globe, description: 'Ivy League, top tech schools, diverse programs' },
  { value: 'uk', label: 'United Kingdom (UK)', icon: Globe, description: 'Oxford, Cambridge, rich history' },
  { value: 'canada', label: 'Canada', icon: Globe, description: 'Quality education, immigration pathways' },
  { value: 'europe', label: 'Europe (Germany, France, etc.)', icon: Globe, description: 'Often tuition-free, cultural experience' },
  { value: 'australia', label: 'Australia & New Zealand', icon: Globe, description: 'Great lifestyle, research opportunities' },
  { value: 'asia', label: 'Asia (Singapore, Japan, Korea)', icon: Globe, description: 'Rising tech hubs, unique cultures' },
  { value: 'anywhere', label: 'Open to any location', icon: Globe, description: 'Flexible about where I study' },
];

export default function Step2_YourDreams() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError } = useFieldValidation();
  const { fieldOfStudy, destinations } = state.answers;
  
  const handleFieldChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'fieldOfStudy', value },
    });
  };
  
  const handleDestinationsChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'destinations', value },
    });
  };
  
  // Special messages based on selections
  const showMedicineMessage = fieldOfStudy === 'medicine';
  const showBusinessMessage = fieldOfStudy === 'business';
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-cold-100 to-hot-100 text-cold-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Step 2 of 6
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          What are your dreams?
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Tell us about your aspirations and where you'd like to study
        </motion.p>
      </div>
      
      {/* Field of Study */}
      <SingleSelect
        questionId="field-of-study"
        question="What field do you want to study?"
        options={fieldOfStudyOptions}
        value={fieldOfStudy}
        onChange={handleFieldChange}
        columns={2}
        error={getError('fieldOfStudy')}
      />
      
      {/* Field-specific messages */}
      <AnimatePresence>
        {showMedicineMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-cold-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-400 to-cold-500 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Medicine pathway noted!</p>
                <p className="text-sm text-gray-600 mt-1">
                  We'll include MCAT requirements and pre-med friendly universities in your recommendations.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        
        {showBusinessMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-hot-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-hot-400 to-hot-500 flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Business track selected!</p>
                <p className="text-sm text-gray-600 mt-1">
                  We'll prioritize GMAT scores and top business school rankings in your recommendations.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Study Destinations */}
      <AnimatePresence>
        {fieldOfStudy && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <MultiSelect
              questionId="destinations"
              question="Where would you like to study?"
              subtitle="Select all destinations that interest you"
              options={destinationOptions}
              value={destinations}
              onChange={handleDestinationsChange}
              columns={2}
              error={getError('destinations')}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Destination tips */}
      <AnimatePresence>
        {destinations?.includes('europe') && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-cold-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-500 to-hot-500 flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Great choice!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Many European universities offer tuition-free or low-cost programs for international students.
                  We'll highlight these opportunities in your results!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
