// Calculate overall form progress percentage

export function calculateProgress(answers, skippedFields = []) {
  // Define all possible fields and their weights
  const fieldWeights = {
    // Step 1 (15%)
    educationLevel: 8,
    gpa: 7,
    
    // Step 2 (20%)
    fieldOfStudy: 10,
    destinations: 10,
    
    // Step 3 (15%)
    budget: 8,
    campusSize: 7,
    
    // Step 4 - Conditional (20%)
    satScore: 4,
    actScore: 4,
    apCourses: 3,
    greScore: 4,
    gmatScore: 4,
    mcatScore: 3,
    aLevelGrades: 3,
    toeflScore: 3,
    ieltsScore: 3,
    duolingoScore: 2,
    englishProficiency: 3,
    interestedInTuitionFree: 2,
    
    // Step 5 (15%)
    extracurriculars: 6,
    achievements: 5,
    researchExperience: 4,
    
    // Step 6 (15%)
    fullName: 3,
    email: 3,
    phone: 3,
    location: 3,
    applyTimeline: 3,
  };
  
  let totalWeight = 0;
  let earnedWeight = 0;
  
  Object.entries(fieldWeights).forEach(([field, weight]) => {
    // Skip fields that are conditionally hidden
    if (skippedFields.includes(field)) {
      return;
    }
    
    totalWeight += weight;
    
    const value = answers[field];
    
    // Check if field has a value
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        if (value.length > 0) {
          earnedWeight += weight;
        }
      } else {
        earnedWeight += weight;
      }
    }
  });
  
  if (totalWeight === 0) return 0;
  
  // Add base progress (endowed progress effect)
  const baseProgress = 8;
  const calculatedProgress = (earnedWeight / totalWeight) * (100 - baseProgress);
  
  return Math.min(100, Math.round(baseProgress + calculatedProgress));
}

// Calculate profile strength (for gamification)
export function calculateProfileStrength(answers) {
  let strength = 0;
  
  // Core fields (40%)
  if (answers.educationLevel) strength += 5;
  if (answers.gpa) strength += 5;
  if (answers.fieldOfStudy) strength += 5;
  if (answers.destinations?.length > 0) strength += 5;
  if (answers.destinations?.length > 2) strength += 5;
  if (answers.budget) strength += 5;
  if (answers.campusSize) strength += 5;
  if (answers.applyTimeline) strength += 5;
  
  // Academic credentials (30%)
  const hasTestScores = 
    answers.satScore || 
    answers.actScore || 
    answers.greScore || 
    answers.gmatScore;
  if (hasTestScores) strength += 10;
  
  const hasEnglishProof = 
    answers.toeflScore || 
    answers.ieltsScore || 
    answers.duolingoScore ||
    answers.englishProficiency === 'native';
  if (hasEnglishProof) strength += 10;
  
  if (answers.apCourses) strength += 5;
  if (answers.aLevelGrades) strength += 5;
  
  // Profile richness (30%)
  if (answers.extracurriculars?.length > 0) strength += 5;
  if (answers.extracurriculars?.length >= 3) strength += 5;
  if (answers.achievements?.length > 0) strength += 5;
  if (answers.achievements?.length >= 2) strength += 5;
  if (answers.researchExperience?.length > 0) strength += 5;
  if (answers.targetUniversities) strength += 5;
  
  return Math.min(100, strength);
}
