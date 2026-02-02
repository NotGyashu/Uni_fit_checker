import { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  // Navigation
  currentStep: 1,
  totalSteps: 6,
  direction: 1, // 1 for forward, -1 for backward
  
  // Form answers
  answers: {
    // Step 1: About You
    educationLevel: null,
    gpa: null,
    
    // Step 2: Your Dreams
    fieldOfStudy: null,
    destinations: [],
    
    // Step 3: Reality Check
    budget: null,
    campusSize: null,
    
    // Step 4: Academic Arsenal (conditional)
    satScore: null,
    actScore: null,
    apCourses: null,
    greScore: null,
    gmatScore: null,
    mcatScore: null,
    aLevelGrades: null,
    toeflScore: null,
    ieltsScore: null,
    duolingoScore: null,
    englishProficiency: null,
    interestedInTuitionFree: null,
    
    // Step 5: Your Story
    extracurriculars: [],
    achievements: [],
    researchExperience: [],
    
    // Step 6: Contact Info
    fullName: '',
    email: '',
    phone: '',
    location: '',
    applyTimeline: null,
    targetUniversities: '',
  },
  
  // Skip logic tracking
  skippedFields: [],
  conditionalMessages: [],
  
  // Gamification
  profileStrength: 0,
  unlockedAchievements: [],
  milestoneReached: null,
  showConfetti: false,
  
  // UI State
  validationErrors: {},
  isSubmitting: false,
  isComplete: false,
  isSubmitted: false,
  
  // Timestamps
  startTime: null,
  lastSavedAt: null,
};

// Action types
const ActionTypes = {
  SET_ANSWER: 'SET_ANSWER',
  SET_MULTIPLE_ANSWERS: 'SET_MULTIPLE_ANSWERS',
  NEXT_STEP: 'NEXT_STEP',
  PREV_STEP: 'PREV_STEP',
  GO_TO_STEP: 'GO_TO_STEP',
  SET_VALIDATION_ERROR: 'SET_VALIDATION_ERROR',
  CLEAR_VALIDATION_ERROR: 'CLEAR_VALIDATION_ERROR',
  CLEAR_ALL_ERRORS: 'CLEAR_ALL_ERRORS',
  UNLOCK_ACHIEVEMENT: 'UNLOCK_ACHIEVEMENT',
  SET_MILESTONE: 'SET_MILESTONE',
  TRIGGER_CONFETTI: 'TRIGGER_CONFETTI',
  HIDE_CONFETTI: 'HIDE_CONFETTI',
  UPDATE_PROFILE_STRENGTH: 'UPDATE_PROFILE_STRENGTH',
  ADD_CONDITIONAL_MESSAGE: 'ADD_CONDITIONAL_MESSAGE',
  CLEAR_CONDITIONAL_MESSAGES: 'CLEAR_CONDITIONAL_MESSAGES',
  SET_SKIPPED_FIELDS: 'SET_SKIPPED_FIELDS',
  SUBMIT_START: 'SUBMIT_START',
  SUBMIT_SUCCESS: 'SUBMIT_SUCCESS',
  SUBMIT_ERROR: 'SUBMIT_ERROR',
  SUBMIT_FORM: 'SUBMIT_FORM',
  HYDRATE_FROM_STORAGE: 'HYDRATE_FROM_STORAGE',
  RESET_FORM: 'RESET_FORM',
  SET_START_TIME: 'SET_START_TIME',
};

// Reducer
function formReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_ANSWER:
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.field]: action.payload.value,
        },
        lastSavedAt: new Date().toISOString(),
      };
    
    case ActionTypes.SET_MULTIPLE_ANSWERS:
      return {
        ...state,
        answers: {
          ...state.answers,
          ...action.payload,
        },
        lastSavedAt: new Date().toISOString(),
      };
    
    case ActionTypes.NEXT_STEP:
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, state.totalSteps + 1), // +1 for results
        direction: 1,
      };
    
    case ActionTypes.PREV_STEP:
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 1),
        direction: -1,
      };
    
    case ActionTypes.GO_TO_STEP:
      return {
        ...state,
        currentStep: action.payload,
        direction: action.payload > state.currentStep ? 1 : -1,
      };
    
    case ActionTypes.SET_VALIDATION_ERROR:
      return {
        ...state,
        validationErrors: {
          ...state.validationErrors,
          [action.payload.field]: action.payload.error,
        },
      };
    
    case ActionTypes.CLEAR_VALIDATION_ERROR:
      const { [action.payload]: removed, ...restErrors } = state.validationErrors;
      return {
        ...state,
        validationErrors: restErrors,
      };
    
    case ActionTypes.CLEAR_ALL_ERRORS:
      return {
        ...state,
        validationErrors: {},
      };
    
    case ActionTypes.UNLOCK_ACHIEVEMENT:
      if (state.unlockedAchievements.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        unlockedAchievements: [...state.unlockedAchievements, action.payload],
      };
    
    case ActionTypes.SET_MILESTONE:
      return {
        ...state,
        milestoneReached: action.payload,
      };
    
    case ActionTypes.TRIGGER_CONFETTI:
      return {
        ...state,
        showConfetti: true,
      };
    
    case ActionTypes.HIDE_CONFETTI:
      return {
        ...state,
        showConfetti: false,
        milestoneReached: null,
      };
    
    case ActionTypes.UPDATE_PROFILE_STRENGTH:
      return {
        ...state,
        profileStrength: action.payload,
      };
    
    case ActionTypes.ADD_CONDITIONAL_MESSAGE:
      return {
        ...state,
        conditionalMessages: [...state.conditionalMessages, action.payload],
      };
    
    case ActionTypes.CLEAR_CONDITIONAL_MESSAGES:
      return {
        ...state,
        conditionalMessages: [],
      };
    
    case ActionTypes.SET_SKIPPED_FIELDS:
      return {
        ...state,
        skippedFields: action.payload,
      };
    
    case ActionTypes.SUBMIT_START:
      return {
        ...state,
        isSubmitting: true,
      };
    
    case ActionTypes.SUBMIT_SUCCESS:
      return {
        ...state,
        isSubmitting: false,
        isComplete: true,
      };
    
    case ActionTypes.SUBMIT_ERROR:
      return {
        ...state,
        isSubmitting: false,
        validationErrors: {
          ...state.validationErrors,
          submit: action.payload,
        },
      };
    
    case ActionTypes.SUBMIT_FORM:
      return {
        ...state,
        isSubmitting: false,
        isComplete: true,
        isSubmitted: true,
      };
    
    case ActionTypes.HYDRATE_FROM_STORAGE:
      return {
        ...state,
        ...action.payload,
        isSubmitting: false,
      };
    
    case ActionTypes.RESET_FORM:
      // Clear localStorage when resetting
      localStorage.removeItem('uni-fit-form');
      return {
        ...initialState,
        startTime: new Date().toISOString(),
      };
    
    case ActionTypes.SET_START_TIME:
      return {
        ...state,
        startTime: action.payload,
      };
    
    default:
      return state;
  }
}

// Context
const FormContext = createContext(null);

// Provider
export function FormProvider({ children }) {
  const [state, dispatch] = useReducer(formReducer, initialState);
  
  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('uni-fit-form');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Check if saved data is less than 7 days old
        const savedDate = new Date(parsed.lastSavedAt);
        const now = new Date();
        const daysDiff = (now - savedDate) / (1000 * 60 * 60 * 24);
        
        if (daysDiff < 7) {
          dispatch({ type: ActionTypes.HYDRATE_FROM_STORAGE, payload: parsed });
        } else {
          localStorage.removeItem('uni-fit-form');
        }
      } catch (e) {
        console.error('Failed to parse saved form data:', e);
        localStorage.removeItem('uni-fit-form');
      }
    }
    
    // Set start time if not already set
    if (!state.startTime) {
      dispatch({ type: ActionTypes.SET_START_TIME, payload: new Date().toISOString() });
    }
  }, []);
  
  // Save to localStorage on state change
  useEffect(() => {
    if (state.lastSavedAt) {
      const toSave = {
        currentStep: state.currentStep,
        answers: state.answers,
        skippedFields: state.skippedFields,
        unlockedAchievements: state.unlockedAchievements,
        profileStrength: state.profileStrength,
        startTime: state.startTime,
        lastSavedAt: state.lastSavedAt,
      };
      localStorage.setItem('uni-fit-form', JSON.stringify(toSave));
    }
  }, [state.lastSavedAt, state.currentStep, state.answers, state.profileStrength]);
  
  return (
    <FormContext.Provider value={{ state, dispatch, ActionTypes }}>
      {children}
    </FormContext.Provider>
  );
}

// Hook
export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
}

export { ActionTypes };
