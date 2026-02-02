// Skip logic determination based on form answers

export function determineSkippedFields(answers) {
  const skippedFields = [];
  const { educationLevel, fieldOfStudy, destinations } = answers;
  
  // Q1 Logic: Education Level affects Q7 (Test Scores)
  const isYoungerStudent = ['9th', '10th', '11th'].includes(educationLevel);
  const isUGStudent = ['12th', 'ug_1-2', 'ug_3-4'].includes(educationLevel);
  const isGradOrProfessional = ['graduate', 'working'].includes(educationLevel);
  
  if (isYoungerStudent) {
    // Skip all test score fields for younger students
    skippedFields.push(
      'satScore', 'actScore', 'apCourses',
      'greScore', 'gmatScore', 'mcatScore'
    );
  } else if (isUGStudent) {
    // Skip GRE/GMAT for UG applicants
    skippedFields.push('greScore', 'gmatScore');
  } else if (isGradOrProfessional) {
    // Skip SAT/ACT/AP for grad applicants
    skippedFields.push('satScore', 'actScore', 'apCourses');
  }
  
  // Q3 Logic: Field of Study affects test visibility
  if (fieldOfStudy !== 'business') {
    skippedFields.push('gmatScore');
  }
  if (fieldOfStudy !== 'medicine') {
    skippedFields.push('mcatScore');
  }
  
  // Q4 Logic: Destination affects tests and questions
  const usaSelected = destinations?.includes('usa');
  const ukOnly = destinations?.length === 1 && destinations.includes('uk');
  const europeSelected = destinations?.includes('europe');
  
  if (!usaSelected && !ukOnly) {
    // SAT/ACT optional if USA not selected
    // Don't skip, but mark as optional (handled in UI)
  }
  
  if (!ukOnly) {
    skippedFields.push('aLevelGrades');
  }
  
  if (!europeSelected) {
    skippedFields.push('interestedInTuitionFree');
  }
  
  // Q11: Research Experience - only for Engineering/Sciences/Medicine + Graduate
  const showResearch = 
    (isGradOrProfessional || isUGStudent) &&
    ['engineering_cs', 'engineering_other', 'medicine', 'life_sciences', 'physical_sciences'].includes(fieldOfStudy);
  
  if (!showResearch) {
    skippedFields.push('researchExperience');
  }
  
  return [...new Set(skippedFields)]; // Remove duplicates
}

// Determine conditional messages to show
export function getConditionalMessages(answers) {
  const messages = [];
  const { 
    educationLevel, 
    gpa, 
    destinations,
    satScore,
    actScore,
    greScore,
    toeflScore,
    ieltsScore,
    extracurriculars,
    achievements 
  } = answers;
  
  // Younger student message
  if (['9th', '10th', '11th'].includes(educationLevel)) {
    messages.push({
      type: 'info',
      icon: '💡',
      title: 'Great timing to start planning!',
      message: 'Focus on building your academic profile. We\'ll recommend prep schools and foundation programs perfect for your journey.',
    });
  }
  
  // Test-optional message
  if (satScore === 'not_taken' && actScore === 'not_taken') {
    messages.push({
      type: 'tip',
      icon: '📝',
      title: 'Consider your options',
      message: 'Many excellent universities are now test-optional! We\'ll include these in your recommendations.',
    });
  }
  
  // Low GRE message
  if (greScore === 'below_310') {
    messages.push({
      type: 'info',
      icon: '🎯',
      title: 'Focus on your strengths',
      message: 'While some top programs require higher scores, many great universities value holistic applications.',
    });
  }
  
  // English test planning message
  if (!toeflScore && !ieltsScore) {
    messages.push({
      type: 'tip',
      icon: '🌍',
      title: 'Plan your English test',
      message: 'We\'ll recommend schools, but confirm English requirements before applying.',
    });
  }
  
  // High achiever with few extracurriculars
  if (
    ['90-95', '95+', 'gpa_3.5-4.0'].includes(gpa) &&
    (!extracurriculars || extracurriculars.length === 0 || extracurriculars.includes('none'))
  ) {
    messages.push({
      type: 'suggestion',
      icon: '⭐',
      title: 'Strengthen your profile',
      message: 'Consider building extracurriculars to complement your excellent academics for top schools.',
    });
  }
  
  // Strong profile message
  if (achievements && achievements.length >= 2) {
    messages.push({
      type: 'positive',
      icon: '🏆',
      title: 'Impressive achievements!',
      message: 'Your exceptional accomplishments will help you stand out, even with slightly lower test scores.',
    });
  }
  
  // Budget-conscious message
  if (destinations?.includes('europe')) {
    messages.push({
      type: 'info',
      icon: '💶',
      title: 'Budget-friendly options',
      message: 'Many European universities offer tuition-free or low-cost programs for international students!',
    });
  }
  
  return messages;
}

// Check if a specific field should be shown
export function shouldShowField(fieldName, answers) {
  const skippedFields = determineSkippedFields(answers);
  return !skippedFields.includes(fieldName);
}

// Get visible test fields based on education level
export function getVisibleTestFields(answers) {
  const { educationLevel, fieldOfStudy, destinations } = answers;
  
  const isYoungerStudent = ['9th', '10th', '11th'].includes(educationLevel);
  const isUGStudent = ['12th', 'ug_1-2', 'ug_3-4'].includes(educationLevel);
  const isGradOrProfessional = ['graduate', 'working'].includes(educationLevel);
  const ukOnly = destinations?.length === 1 && destinations.includes('uk');
  
  if (isYoungerStudent) {
    return [];
  }
  
  const fields = [];
  
  if (isUGStudent) {
    if (!ukOnly) {
      fields.push('satScore', 'actScore', 'apCourses');
    }
    if (ukOnly) {
      fields.push('aLevelGrades');
    }
  }
  
  if (isGradOrProfessional) {
    fields.push('greScore');
    if (fieldOfStudy === 'business') {
      fields.push('gmatScore');
    }
  }
  
  if (fieldOfStudy === 'medicine') {
    fields.push('mcatScore');
  }
  
  return fields;
}
