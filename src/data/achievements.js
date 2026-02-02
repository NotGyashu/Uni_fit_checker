// Achievement definitions

export const achievements = [
  {
    id: 'first_step',
    title: 'Journey Begins! 🚀',
    description: 'Completed your first question',
    icon: '🚀',
    trigger: (answers) => {
      const filledFields = Object.values(answers).filter((v) => {
        if (Array.isArray(v)) return v.length > 0;
        if (typeof v === 'string') return v.trim().length > 0;
        return v !== null && v !== undefined;
      });
      return filledFields.length >= 1;
    },
  },
  {
    id: 'dreamer',
    title: 'Dream Big! ✨',
    description: 'Selected your dream destinations',
    icon: '✨',
    trigger: (answers) => answers.destinations?.length > 0,
  },
  {
    id: 'globetrotter',
    title: 'Globetrotter! 🌍',
    description: 'Selected 3+ study destinations',
    icon: '🌍',
    trigger: (answers) => answers.destinations?.length >= 3,
  },
  {
    id: 'overachiever',
    title: 'Overachiever! 🏆',
    description: 'Listed 2+ exceptional achievements',
    icon: '🏆',
    trigger: (answers) => {
      const achievements = answers.achievements || [];
      return achievements.filter((a) => a !== 'none').length >= 2;
    },
  },
  {
    id: 'well_rounded',
    title: 'Well-Rounded! ⚡',
    description: 'Active in 3+ extracurricular activities',
    icon: '⚡',
    trigger: (answers) => {
      const activities = answers.extracurriculars || [];
      return activities.filter((a) => a !== 'none').length >= 3;
    },
  },
  {
    id: 'scholar',
    title: 'Top Scholar! 📚',
    description: 'Exceptional academic performance',
    icon: '📚',
    trigger: (answers) => {
      return ['95+', 'gpa_3.5-4.0'].includes(answers.gpa);
    },
  },
  {
    id: 'test_ready',
    title: 'Test Ready! 📝',
    description: 'Completed all standardized test sections',
    icon: '📝',
    trigger: (answers) => {
      const hasUGTests = answers.satScore || answers.actScore;
      const hasGradTests = answers.greScore || answers.gmatScore;
      const hasEnglish = answers.toeflScore || answers.ieltsScore || answers.englishProficiency === 'native';
      return (hasUGTests || hasGradTests) && hasEnglish;
    },
  },
  {
    id: 'researcher',
    title: 'Young Researcher! 🔬',
    description: 'Has research experience',
    icon: '🔬',
    trigger: (answers) => {
      const research = answers.researchExperience || [];
      return research.filter((r) => r !== 'none').length >= 1;
    },
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist! 💯',
    description: 'Filled out every field thoroughly',
    icon: '💯',
    trigger: (answers) => {
      const requiredFields = ['educationLevel', 'gpa', 'fieldOfStudy', 'destinations', 'budget', 'campusSize'];
      return requiredFields.every((field) => {
        const value = answers[field];
        if (Array.isArray(value)) return value.length > 0;
        return value !== null && value !== undefined;
      });
    },
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon! ⚡',
    description: 'Completed form quickly',
    icon: '⚡',
    trigger: (answers, meta) => {
      // Check if form was completed in under 3 minutes
      // Only trigger when form is submitted
      return meta?.isSubmitted && meta?.completionTime && meta.completionTime < 180000;
    },
  },
];

// Get achievement by ID
export function getAchievementById(id) {
  return achievements.find((a) => a.id === id);
}

// Get all unlocked achievements
export function getUnlockedAchievements(unlockedIds) {
  return achievements.filter((a) => unlockedIds.includes(a.id));
}
