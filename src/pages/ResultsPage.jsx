import { motion } from 'framer-motion';
import { useFormContext } from '../context/FormContext';
import { useConfetti } from '../hooks/useConfetti';
import { useEffect, useState } from 'react';
import {
  GraduationCap, Star, Target, CheckCircle, Sparkles, Trophy, Gift,
  Phone, Mail, RefreshCcw, MapPin, DollarSign, Loader2, PartyPopper,
  Users, Building2, Award, Calendar, ChevronRight
} from 'lucide-react';

// Mock university data - in production, this would come from an API
const generateMockResults = (answers) => {
  const dreamSchools = [
    { name: 'Harvard University', location: 'Cambridge, MA', country: 'usa', matchScore: 95, reasons: ['Strong academics', 'Research opportunities', 'Global reputation'] },
    { name: 'Stanford University', location: 'Stanford, CA', country: 'usa', matchScore: 92, reasons: ['Tech hub proximity', 'Innovation focus', 'Strong in your field'] },
    { name: 'MIT', location: 'Cambridge, MA', country: 'usa', matchScore: 94, reasons: ['World-class STEM', 'Research opportunities', 'Career outcomes'] },
    { name: 'University of Oxford', location: 'Oxford', country: 'uk', matchScore: 91, reasons: ['Historic excellence', 'Tutorial system', 'Global network'] },
    { name: 'University of Cambridge', location: 'Cambridge', country: 'uk', matchScore: 90, reasons: ['Research excellence', 'Academic prestige', 'Strong alumni network'] },
  ];
  
  const targetSchools = [
    { name: 'University of Michigan', location: 'Ann Arbor, MI', country: 'usa', matchScore: 85, reasons: ['Strong programs', 'Good value', 'Active campus'] },
    { name: 'University of Toronto', location: 'Toronto, ON', country: 'canada', matchScore: 83, reasons: ['Research focus', 'Diverse community', 'Immigration pathways'] },
    { name: 'Imperial College London', location: 'London', country: 'uk', matchScore: 84, reasons: ['STEM excellence', 'Industry connections', 'City location'] },
    { name: 'University of Melbourne', location: 'Melbourne', country: 'australia', matchScore: 82, reasons: ['Quality education', 'Great lifestyle', 'Research opportunities'] },
    { name: 'ETH Zurich', location: 'Zurich', country: 'europe', matchScore: 86, reasons: ['Engineering excellence', 'Low tuition', 'Research focus'] },
  ];
  
  const safeSchools = [
    { name: 'University of British Columbia', location: 'Vancouver, BC', country: 'canada', matchScore: 78, reasons: ['Beautiful campus', 'Strong programs', 'Immigration options'] },
    { name: "King's College London", location: 'London', country: 'uk', matchScore: 76, reasons: ['Central location', 'Diverse programs', 'Historic institution'] },
    { name: 'University of Sydney', location: 'Sydney', country: 'australia', matchScore: 75, reasons: ['Great lifestyle', 'Strong programs', 'Career support'] },
    { name: 'Technical University of Munich', location: 'Munich', country: 'europe', matchScore: 77, reasons: ['Low tuition', 'Engineering focus', 'Industry connections'] },
    { name: 'National University of Singapore', location: 'Singapore', country: 'asia', matchScore: 79, reasons: ['Asian hub', 'World-class', 'Career opportunities'] },
  ];
  
  // Filter by destinations if selected
  const filterByDestination = (schools) => {
    if (!answers.destinations || answers.destinations.includes('anywhere')) {
      return schools;
    }
    return schools.filter(school => answers.destinations.includes(school.country));
  };
  
  return {
    dream: filterByDestination(dreamSchools).slice(0, 5),
    target: filterByDestination(targetSchools).slice(0, 5),
    safe: filterByDestination(safeSchools).slice(0, 5),
  };
};

const SchoolCard = ({ school, index, category }) => {
  const categoryColors = {
    dream: { bg: 'bg-gradient-to-br from-cold-50 to-hot-50', border: 'border-cold-200', badge: 'bg-gradient-to-r from-cold-500 to-hot-500 text-white' },
    target: { bg: 'bg-gradient-to-br from-cold-50 to-cold-100', border: 'border-cold-200', badge: 'bg-cold-500 text-white' },
    safe: { bg: 'bg-gradient-to-br from-green-50 to-emerald-50', border: 'border-green-200', badge: 'bg-green-500 text-white' },
  };
  
  const colors = categoryColors[category];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`p-5 rounded-2xl border-2 ${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-300`}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-display font-bold text-gray-800">{school.name}</h4>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5" />
            {school.location}
          </p>
        </div>
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${colors.badge}`}>
          {school.matchScore}% match
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {school.reasons.map((reason, i) => (
          <span key={i} className="text-xs bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-full text-gray-600 border border-white/50">
            {reason}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const CategorySection = ({ title, icon: Icon, schools, category, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-4"
  >
    <div className="flex items-center gap-3">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
        category === 'dream' ? 'bg-gradient-to-br from-cold-500 to-hot-500' :
        category === 'target' ? 'bg-gradient-to-br from-cold-400 to-cold-600' :
        'bg-gradient-to-br from-green-400 to-emerald-500'
      }`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <h3 className="text-xl font-display font-bold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
    <div className="grid gap-4">
      {schools.map((school, index) => (
        <SchoolCard key={school.name} school={school} index={index} category={category} />
      ))}
    </div>
  </motion.div>
);

export default function ResultsPage() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { triggerCompletionConfetti } = useConfetti();
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const mockResults = generateMockResults(state.answers);
      setResults(mockResults);
      setIsLoading(false);
      triggerCompletionConfetti();
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleStartOver = () => {
    dispatch({ type: ActionTypes.RESET_FORM });
  };
  
  const handleScheduleCall = () => {
    // In production, this would open a calendar or contact form
    alert('Scheduling feature coming soon!');
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto"
          >
            <Loader2 className="w-16 h-16 text-cold-500" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">Analyzing your profile...</h2>
            <p className="text-gray-500 font-body">Finding your perfect university matches</p>
          </div>
          <motion.div
            className="flex justify-center gap-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {[GraduationCap, Target, Sparkles].map((Icon, i) => (
              <motion.div
                key={i}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-cold-100 to-hot-100 flex items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.5, delay: i * 0.15, repeat: Infinity }}
              >
                <Icon className="w-5 h-5 text-cold-600" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="glass-card border-b border-white/30 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cold-500 to-hot-500 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-gray-800">UniFit Checker</span>
            </div>
            <button
              onClick={handleStartOver}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
              Start Over
            </button>
          </div>
        </div>
      </div>
      
      {/* Results Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="w-20 h-20 mx-auto bg-gradient-to-br from-cold-500 to-hot-500 rounded-3xl flex items-center justify-center"
          >
            <PartyPopper className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-800">
            Your University Matches!
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto font-body">
            Based on your profile, we've found {(results?.dream?.length || 0) + (results?.target?.length || 0) + (results?.safe?.length || 0)} universities 
            that could be a great fit for you.
          </p>
          
          {/* Profile Summary */}
          <div className="flex justify-center gap-3 flex-wrap pt-4">
            <div className="px-4 py-2 glass-card rounded-full text-sm flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cold-500" />
              <span className="font-medium text-gray-800">{state.answers.educationLevel}</span>
            </div>
            <div className="px-4 py-2 glass-card rounded-full text-sm flex items-center gap-2">
              <Award className="w-4 h-4 text-hot-500" />
              <span className="font-medium text-gray-800">{state.answers.fieldOfStudy}</span>
            </div>
            <div className="px-4 py-2 glass-card rounded-full text-sm flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-500" />
              <span className="font-medium text-gray-800">{state.answers.budget}</span>
            </div>
          </div>
        </motion.div>
        
        {/* Dream Schools */}
        {results?.dream?.length > 0 && (
          <CategorySection
            title="Dream Schools"
            icon={Star}
            description="Highly selective - your reach schools with strong match potential"
            schools={results.dream}
            category="dream"
          />
        )}
        
        {/* Target Schools */}
        {results?.target?.length > 0 && (
          <CategorySection
            title="Target Schools"
            icon={Target}
            description="Good match for your profile - solid chances of admission"
            schools={results.target}
            category="target"
          />
        )}
        
        {/* Safe Schools */}
        {results?.safe?.length > 0 && (
          <CategorySection
            title="Safe Schools"
            icon={CheckCircle}
            description="Strong likelihood of acceptance - excellent backup options"
            schools={results.safe}
            category="safe"
          />
        )}
        
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-cold-500 via-cold-600 to-hot-500 rounded-3xl p-8 text-white text-center space-y-6 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative">
            <h3 className="text-2xl font-display font-bold mb-2">Ready to take the next step?</h3>
            <p className="text-white/80 font-body">
              Our admissions experts can help you craft a winning application strategy.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleScheduleCall}
              className="px-8 py-4 bg-white text-cold-600 rounded-2xl font-display font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Schedule Free Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/20 text-white rounded-2xl font-display font-semibold backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Get Results via Email
            </motion.button>
          </div>
          
          <p className="text-xs text-white/60 relative font-body">
            No commitment required. 100% free consultation with our experts.
          </p>
        </motion.div>
        
        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center space-y-4 py-8"
        >
          <div className="flex justify-center -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-10 h-10 bg-gradient-to-br from-cold-100 to-hot-100 rounded-full border-2 border-white flex items-center justify-center">
                <Users className="w-5 h-5 text-cold-600" />
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-sm font-body">
            Join <span className="font-semibold text-gray-700">2,500+</span> students who found their dream university with us
          </p>
        </motion.div>
      </div>
      
      {/* Footer */}
      <div className="border-t border-white/30 glass-card py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-400 font-body">
          <p>© 2026 UniFit Checker by Rostrum Education. All rights reserved.</p>
          <p className="mt-2">
            <a href="#" className="hover:text-gray-600">Privacy Policy</a>
            {' • '}
            <a href="#" className="hover:text-gray-600">Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
}
