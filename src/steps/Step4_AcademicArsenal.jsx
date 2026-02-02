import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import SingleSelect from '../components/inputs/SingleSelect';
import { 
  FileText, Award, BookOpen, GraduationCap, Briefcase, 
  Languages, CheckCircle, Lightbulb, Star
} from 'lucide-react';

const satOptions = [
  { value: 'not_taken', label: 'Not taken yet', icon: FileText },
  { value: 'below_1200', label: 'Below 1200', icon: FileText },
  { value: '1200-1350', label: '1200-1350', icon: FileText },
  { value: '1350-1450', label: '1350-1450', icon: Award },
  { value: '1450-1550', label: '1450-1550', icon: Award },
  { value: '1550+', label: '1550+', icon: Star },
];

const actOptions = [
  { value: 'not_taken', label: 'Not taken yet', icon: FileText },
  { value: 'below_24', label: 'Below 24', icon: FileText },
  { value: '24-28', label: '24-28', icon: FileText },
  { value: '28-32', label: '28-32', icon: Award },
  { value: '32-34', label: '32-34', icon: Award },
  { value: '34+', label: '34+', icon: Star },
];

const apOptions = [
  { value: 'none', label: 'None', icon: BookOpen },
  { value: '1-3', label: '1-3 courses', icon: BookOpen },
  { value: '4-6', label: '4-6 courses', icon: Award },
  { value: '7+', label: '7+ courses', icon: Star },
];

const greOptions = [
  { value: 'not_taken', label: 'Not taken yet', icon: FileText },
  { value: 'below_310', label: 'Below 310', icon: FileText },
  { value: '310-320', label: '310-320', icon: Award },
  { value: '320-330', label: '320-330', icon: Award },
  { value: '330-340', label: '330-340', icon: Star },
];

const gmatOptions = [
  { value: 'not_taken', label: 'Not taken yet', icon: FileText },
  { value: 'below_650', label: 'Below 650', icon: FileText },
  { value: '650-700', label: '650-700', icon: Award },
  { value: '700-730', label: '700-730', icon: Award },
  { value: '730+', label: '730+', icon: Star },
];

const englishOptions = [
  { value: 'native', label: 'Native English speaker', icon: Languages },
  { value: 'planning', label: 'Planning to take test soon', icon: FileText },
];

const toeflOptions = [
  { value: 'not_taken', label: 'Not taken', icon: FileText },
  { value: 'below_90', label: 'Below 90', icon: FileText },
  { value: '90-100', label: '90-100', icon: Award },
  { value: '100-110', label: '100-110', icon: Award },
  { value: '110-120', label: '110-120', icon: Star },
];

const ieltsOptions = [
  { value: 'not_taken', label: 'Not taken', icon: FileText },
  { value: 'below_6.5', label: 'Below 6.5', icon: FileText },
  { value: '6.5-7.0', label: '6.5-7.0', icon: Award },
  { value: '7.0-8.0', label: '7.0-8.0', icon: Award },
  { value: '8.0+', label: '8.0+', icon: Star },
];

export default function Step4_AcademicArsenal() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError } = useFieldValidation();
  const { answers } = state;
  
  const handleChange = (field) => (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field, value },
    });
  };
  
  const isYoungerStudent = ['9th', '10th', '11th'].includes(answers.educationLevel);
  const isUGStudent = ['12th', 'ug_1-2', 'ug_3-4'].includes(answers.educationLevel);
  const isGradStudent = ['graduate', 'working'].includes(answers.educationLevel);
  const testOptionalSelected = answers.satScore === 'not_taken' && answers.actScore === 'not_taken';
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-cold-100 to-hot-100 text-cold-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Step 4 of 6
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Your Academic Arsenal
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {isYoungerStudent 
            ? "Focus on building your profile - these tests come later!" 
            : "Tell us about your standardized test scores"}
        </motion.p>
      </div>
      
      {/* Younger Student Message */}
      {isYoungerStudent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 glass-card rounded-2xl border border-cold-200 text-center"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-cold-500 to-hot-500 flex items-center justify-center mb-4">
            <Lightbulb className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-display font-bold text-gray-800 text-lg mb-2">Perfect timing!</h3>
          <p className="text-gray-600">
            You're still building your foundation. Focus on maintaining strong grades
            and exploring extracurriculars. We'll recommend prep programs and foundation
            courses that match your goals!
          </p>
        </motion.div>
      )}
      
      {/* UG Test Scores */}
      {isUGStudent && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-6"
          >
            <SingleSelect
              questionId="sat-score"
              question="SAT Score"
              options={satOptions}
              value={answers.satScore}
              onChange={handleChange('satScore')}
              columns={1}
              required={false}
            />
            
            <SingleSelect
              questionId="act-score"
              question="ACT Score"
              options={actOptions}
              value={answers.actScore}
              onChange={handleChange('actScore')}
              columns={1}
              required={false}
            />
          </motion.div>
          
          {/* Test optional message */}
          <AnimatePresence>
            {testOptionalSelected && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 glass-card rounded-2xl border border-cold-200"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-400 to-cold-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-gray-800">Test-optional is okay!</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Many top universities are now test-optional. We'll include these 
                      in your recommendations and highlight scholarship opportunities.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <SingleSelect
            questionId="ap-courses"
            question="AP Courses Taken"
            subtitle="Advanced Placement courses show academic rigor"
            options={apOptions}
            value={answers.apCourses}
            onChange={handleChange('apCourses')}
            columns={2}
            required={false}
          />
        </>
      )}
      
      {/* Grad Test Scores */}
      {isGradStudent && (
        <>
          <SingleSelect
            questionId="gre-score"
            question="GRE Score"
            subtitle="Required for most graduate programs"
            options={greOptions}
            value={answers.greScore}
            onChange={handleChange('greScore')}
            columns={2}
            required={false}
          />
          
          {answers.fieldOfStudy === 'business' && (
            <SingleSelect
              questionId="gmat-score"
              question="GMAT Score"
              subtitle="Preferred for MBA and business programs"
              options={gmatOptions}
              value={answers.gmatScore}
              onChange={handleChange('gmatScore')}
              columns={2}
              required={false}
            />
          )}
        </>
      )}
      
      {/* English Proficiency */}
      {!isYoungerStudent && (
        <div className="pt-4 border-t border-white/30">
          <motion.h3
            className="text-lg font-display font-bold text-gray-800 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            English Proficiency
          </motion.h3>
          
          <SingleSelect
            questionId="english-proficiency"
            question="What's your English proficiency status?"
            options={englishOptions}
            value={answers.englishProficiency}
            onChange={handleChange('englishProficiency')}
            columns={2}
            required={false}
          />
          
          {answers.englishProficiency !== 'native' && answers.englishProficiency && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 grid md:grid-cols-2 gap-4"
            >
              <SingleSelect
                questionId="toefl"
                question="TOEFL iBT"
                options={toeflOptions}
                value={answers.toeflScore}
                onChange={handleChange('toeflScore')}
                columns={1}
                required={false}
              />
              
              <SingleSelect
                questionId="ielts"
                question="IELTS Academic"
                options={ieltsOptions}
                value={answers.ieltsScore}
                onChange={handleChange('ieltsScore')}
                columns={1}
                required={false}
              />
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
