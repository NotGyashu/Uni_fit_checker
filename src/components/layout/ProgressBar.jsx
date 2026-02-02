import { motion } from 'framer-motion';
import { useFormNavigation } from '../../hooks/useFormNavigation';
import { progressVariants } from '../../utils/animations';
import { Sprout, Leaf, TreeDeciduous, Trophy } from 'lucide-react';

const milestones = [
  { percent: 25, icon: Sprout, label: 'Getting Started' },
  { percent: 50, icon: Leaf, label: 'Halfway There' },
  { percent: 75, icon: TreeDeciduous, label: 'Almost Done' },
  { percent: 100, icon: Trophy, label: 'Complete!' },
];

export default function ProgressBar() {
  const { progress } = useFormNavigation();
  
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      {/* Progress percentage */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600 font-body">Your Progress</span>
        <motion.span 
          className="text-sm font-display font-bold bg-gradient-to-r from-hot-600 to-cold-600 bg-clip-text text-transparent"
          key={progress}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500 }}
        >
          {progress}% Complete
        </motion.span>
      </div>
      
      {/* Progress bar container */}
      <div className="relative h-4 bg-white/50 rounded-full overflow-hidden shadow-inner border border-white/30 backdrop-blur-sm">
        {/* Animated fill */}
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-hot-500 via-cold-500 to-hot-500 rounded-full"
          style={{ backgroundSize: '200% 100%' }}
          variants={progressVariants}
          initial="initial"
          animate="animate"
          custom={progress}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
        
        {/* Milestone markers */}
        {milestones.map((milestone) => {
          const IconComponent = milestone.icon;
          const isReached = progress >= milestone.percent;
          
          return (
            <div
              key={milestone.percent}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              style={{ left: `${milestone.percent}%` }}
            >
              <motion.div
                className={`w-7 h-7 rounded-full flex items-center justify-center
                  ${isReached 
                    ? 'bg-gradient-to-br from-hot-500 to-cold-500 shadow-lg' 
                    : 'bg-white/60 border border-gray-200'
                  }`}
                animate={isReached ? {
                  scale: [1, 1.2, 1],
                  transition: { duration: 0.3 }
                } : {}}
              >
                <IconComponent className={`w-3.5 h-3.5 ${isReached ? 'text-white' : 'text-gray-400'}`} />
              </motion.div>
            </div>
          );
        })}
      </div>
      
      {/* Milestone labels */}
      <div className="relative h-6 mt-1">
        {milestones.map((milestone) => {
          const isReached = progress >= milestone.percent;
          
          return (
            <motion.span
              key={milestone.percent}
              className={`absolute text-xs font-body transform -translate-x-1/2 whitespace-nowrap
                ${isReached ? 'text-cold-600 font-medium' : 'text-gray-400'}`}
              style={{ left: `${milestone.percent}%` }}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: milestone.percent / 200 }}
            >
              {milestone.label}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}
