import { useCallback, useMemo } from 'react';
import { useFormContext } from '../context/FormContext';
import { determineSkippedFields } from '../utils/skipLogic';
import { calculateProgress } from '../utils/calculateProgress';

export function useFormNavigation() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { currentStep, totalSteps, answers } = state;
  
  // Determine which fields should be skipped based on current answers
  const skippedFields = useMemo(() => {
    return determineSkippedFields(answers);
  }, [answers]);
  
  // Calculate actual progress accounting for skipped fields
  const progress = useMemo(() => {
    return calculateProgress(answers, skippedFields);
  }, [answers, skippedFields]);
  
  // Check if we can proceed to next step
  const canGoNext = useMemo(() => {
    // Validation logic per step
    switch (currentStep) {
      case 1:
        return answers.educationLevel && answers.gpa;
      case 2:
        return answers.fieldOfStudy && answers.destinations?.length > 0;
      case 3:
        return answers.budget && answers.campusSize;
      case 4:
        // Conditional - depends on education level
        return true; // Will be validated in step component
      case 5:
        return true; // Optional selections
      case 6:
        return (
          answers.fullName?.trim() &&
          answers.email?.trim() &&
          answers.phone?.trim()
        );
      default:
        return true;
    }
  }, [currentStep, answers]);
  
  const canGoPrevious = currentStep > 1;
  
  const goToNext = useCallback(() => {
    if (currentStep <= totalSteps) {
      dispatch({ type: ActionTypes.NEXT_STEP });
      
      // Check for milestone achievements
      const newProgress = calculateProgress(
        answers, 
        determineSkippedFields(answers)
      );
      
      if (newProgress >= 25 && progress < 25) {
        dispatch({ type: ActionTypes.SET_MILESTONE, payload: 25 });
        dispatch({ type: ActionTypes.TRIGGER_CONFETTI });
      } else if (newProgress >= 50 && progress < 50) {
        dispatch({ type: ActionTypes.SET_MILESTONE, payload: 50 });
        dispatch({ type: ActionTypes.TRIGGER_CONFETTI });
      } else if (newProgress >= 75 && progress < 75) {
        dispatch({ type: ActionTypes.SET_MILESTONE, payload: 75 });
        dispatch({ type: ActionTypes.TRIGGER_CONFETTI });
      }
    }
  }, [currentStep, totalSteps, dispatch, ActionTypes, answers, progress]);
  
  const goToPrevious = useCallback(() => {
    if (currentStep > 1) {
      dispatch({ type: ActionTypes.PREV_STEP });
    }
  }, [currentStep, dispatch, ActionTypes]);
  
  const goToStep = useCallback((step) => {
    if (step >= 1 && step <= totalSteps + 1) {
      dispatch({ type: ActionTypes.GO_TO_STEP, payload: step });
    }
  }, [totalSteps, dispatch, ActionTypes]);
  
  return {
    currentStep,
    totalSteps,
    progress,
    canGoNext,
    canGoPrevious,
    goToNext,
    goToPrevious,
    goToStep,
    skippedFields,
    direction: state.direction,
  };
}
