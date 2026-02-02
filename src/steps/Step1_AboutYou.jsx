import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import SingleSelect from '../components/inputs/SingleSelect';
import { BookOpen, GraduationCap, School, Briefcase, TrendingUp, Award, Lightbulb } from 'lucide-react';

const educationOptions = [
  { value: '9th', label: '9th Grade', icon: BookOpen },
  { value: '10th', label: '10th Grade', icon: BookOpen },
  { value: '11th', label: '11th Grade', icon: BookOpen },
  { value: '12th', label: '12th Grade / High School Senior', icon: GraduationCap },
  { value: 'ug_1-2', label: 'Undergraduate (Year 1-2)', icon: School },
  { value: 'ug_3-4', label: 'Undergraduate (Year 3-4)', icon: School },
  { value: 'graduate', label: 'Graduate / College Passout', icon: GraduationCap },
  { value: 'working', label: 'Working Professional', icon: Briefcase },
];

const gpaOptions = [
  { value: 'below_60', label: 'Below 60%', icon: TrendingUp },
  { value: '60-70', label: '60-70%', icon: TrendingUp },
  { value: '70-80', label: '70-80%', icon: TrendingUp },
  { value: '80-85', label: '80-85%', icon: TrendingUp },
  { value: '85-90', label: '85-90%', icon: Award },
  { value: '90-95', label: '90-95%', icon: Award },
  { value: '95+', label: '95%+', icon: Award },
  { value: 'gpa_2.5-3.0', label: 'GPA 2.5-3.0 / 4.0', icon: TrendingUp },
  { value: 'gpa_3.0-3.5', label: 'GPA 3.0-3.5 / 4.0', icon: TrendingUp },
  { value: 'gpa_3.5-4.0', label: 'GPA 3.5-4.0 / 4.0', icon: Award },
];

export default function Step1_AboutYou() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError } = useFieldValidation();
  const { educationLevel, gpa } = state.answers;
  
  const handleEducationChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'educationLevel', value },
    });
  };
  
  const handleGpaChange = (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field: 'gpa', value },
    });
  };
  
  // Show special message for younger students
  const isYoungerStudent = ['9th', '10th', '11th'].includes(educationLevel);
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-hot-100 to-cold-100 text-hot-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Step 1 of 6
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Let's start with the basics
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Tell us about your current academic journey
        </motion.p>
      </div>
      
      {/* Education Level Question */}
      <SingleSelect
        questionId="education-level"
        question="What's your current education level?"
        options={educationOptions}
        value={educationLevel}
        onChange={handleEducationChange}
        columns={2}
        error={getError('educationLevel')}
      />
      
      {/* Younger Student Message */}
      <AnimatePresence>
        {isYoungerStudent && (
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
                <p className="font-display font-semibold text-gray-800">Great timing to start planning!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Focus on building your academic profile. We'll recommend prep schools and
                  foundation programs perfect for your journey.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* GPA Question - Show after education is selected */}
      <AnimatePresence>
        {educationLevel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <SingleSelect
              questionId="gpa"
              question="What's your approximate GPA/Percentage?"
              subtitle="Select the option closest to your current academic standing"
              options={gpaOptions}
              value={gpa}
              onChange={handleGpaChange}
              columns={2}
              error={getError('gpa')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
