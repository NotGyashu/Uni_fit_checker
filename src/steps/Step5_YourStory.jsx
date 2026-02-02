import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useFieldValidation } from '../hooks/useFieldValidation';
import MultiSelect from '../components/inputs/MultiSelect';
import { shouldShowField } from '../utils/skipLogic';
import { 
  Trophy, Users, Palette, Crown, Heart, Briefcase, Target, FileText,
  Award, Rocket, Medal, Star, Mic, FlaskConical, BookOpen, Code, Building, Lightbulb
} from 'lucide-react';

const extracurricularOptions = [
  { value: 'sports', label: 'Sports / Athletics', icon: Trophy, description: 'School/college team member' },
  { value: 'clubs', label: 'Clubs & Organizations', icon: Users, description: 'Debate, Robotics, Coding clubs' },
  { value: 'arts', label: 'Arts & Creative', icon: Palette, description: 'Music, Dance, Theater, Photography' },
  { value: 'leadership', label: 'Student Leadership', icon: Crown, description: 'Class rep, Club president, Student council' },
  { value: 'volunteering', label: 'Volunteering / Community Service', icon: Heart, description: 'NGO work, social causes' },
  { value: 'work', label: 'Part-time Work / Internships', icon: Briefcase, description: 'Relevant work experience' },
  { value: 'hobbies', label: 'Hobbies & Personal Projects', icon: Target, description: 'Self-directed learning' },
  { value: 'none', label: 'None / Minimal involvement', icon: FileText, description: 'Planning to start' },
];

const achievementOptions = [
  { value: 'competitions', label: 'National/International Competition Awards', icon: Award, description: 'Olympiads, Hackathons, Science fairs' },
  { value: 'research', label: 'Published Research Papers or Patents', icon: FlaskConical, description: 'Academic publications' },
  { value: 'initiative', label: 'Founded/Led Significant Initiative', icon: Rocket, description: 'Startup, NGO, Major project' },
  { value: 'sports_national', label: 'State/National Level Sports', icon: Medal, description: 'Competitive achievements' },
  { value: 'portfolio', label: 'Exceptional Creative Portfolio', icon: Palette, description: 'Exhibitions, Performances, Published work' },
  { value: 'work_experience', label: 'Significant Work Experience', icon: Briefcase, description: '1+ years in relevant field' },
  { value: 'speaker', label: 'TEDx Speaker / Conference Presenter', icon: Mic, description: 'Public speaking achievements' },
  { value: 'none', label: 'None of the above', icon: FileText, description: 'Still building achievements' },
];

const researchOptions = [
  { value: 'independent', label: 'Completed independent research project', icon: FlaskConical },
  { value: 'published', label: 'Published research paper (peer-reviewed)', icon: BookOpen },
  { value: 'conference', label: 'Presented at academic conference', icon: Mic },
  { value: 'ongoing', label: 'Working on research with professor/mentor', icon: Users },
  { value: 'capstone', label: 'Completed capstone/thesis project', icon: Award },
  { value: 'technical', label: 'Built significant technical project', icon: Code, description: 'GitHub portfolio, apps' },
  { value: 'internship', label: 'Participated in research internship', icon: Building },
  { value: 'none', label: 'No formal research experience', icon: FileText },
];

export default function Step5_YourStory() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { getError } = useFieldValidation();
  const { answers } = state;
  
  const handleChange = (field) => (value) => {
    dispatch({
      type: ActionTypes.SET_ANSWER,
      payload: { field, value },
    });
  };
  
  const showResearch = shouldShowField('researchExperience', answers);
  const hasNoExtracurriculars = answers.extracurriculars?.includes('none');
  const hasMultipleActivities = (answers.extracurriculars?.filter(e => e !== 'none').length || 0) >= 3;
  const hasMultipleAchievements = (answers.achievements?.filter(a => a !== 'none').length || 0) >= 2;
  const highGPA = ['90-95', '95+', 'gpa_3.5-4.0'].includes(answers.gpa);
  
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-gradient-to-r from-hot-100 to-cold-100 text-hot-700 rounded-full text-sm font-accent font-semibold mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Step 5 of 6
        </motion.span>
        <motion.h1
          className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          What's your story?
        </motion.h1>
        <motion.p
          className="text-gray-500 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          This is where you shine! Share what makes you unique
        </motion.p>
      </div>
      
      {/* Extracurriculars */}
      <MultiSelect
        questionId="extracurriculars"
        question="What extracurricular activities are you involved in?"
        subtitle="Select all that apply"
        options={extracurricularOptions}
        value={answers.extracurriculars}
        onChange={handleChange('extracurriculars')}
        columns={2}
        required={false}
      />
      
      {/* Messages based on extracurricular selection */}
      <AnimatePresence>
        {hasNoExtracurriculars && highGPA && (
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
                <p className="font-display font-semibold text-gray-800">Strengthen your profile!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Your excellent academics are impressive! Consider adding extracurriculars 
                  to make your application more competitive for top universities.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        
        {hasMultipleActivities && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-cold-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-400 to-cold-500 flex items-center justify-center flex-shrink-0">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Well-rounded profile!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Your diverse activities show great initiative. Universities love students 
                  who balance academics with meaningful extracurriculars!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Achievements/Spikes */}
      <MultiSelect
        questionId="achievements"
        question="Do you have any exceptional achievements or 'spikes'?"
        subtitle="These can significantly boost your application"
        options={achievementOptions}
        value={answers.achievements}
        onChange={handleChange('achievements')}
        columns={2}
        required={false}
      />
      
      {/* Achievement messages */}
      <AnimatePresence>
        {hasMultipleAchievements && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 glass-card rounded-2xl border border-cold-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-500 to-hot-500 flex items-center justify-center flex-shrink-0">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-semibold text-gray-800">Outstanding achievements!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Your exceptional accomplishments will help you stand out! 
                  We'll include more "Dream" schools in your recommendations.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Research Experience - Conditional */}
      {showResearch && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4 border-t border-white/30"
        >
          <MultiSelect
            questionId="research"
            question="What research or academic project experience do you have?"
            subtitle="Important for STEM and graduate programs"
            options={researchOptions}
            value={answers.researchExperience}
            onChange={handleChange('researchExperience')}
            columns={2}
            required={false}
          />
        </motion.div>
      )}
    </div>
  );
}
