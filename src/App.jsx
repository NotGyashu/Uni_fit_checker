import { AnimatePresence } from 'framer-motion';
import { FormProvider, useFormContext } from './context/FormContext';
import FormContainer from './components/layout/FormContainer';
import ResultsPage from './pages/ResultsPage';
import {
  Step1_AboutYou,
  Step2_YourDreams,
  Step3_RealityCheck,
  Step4_AcademicArsenal,
  Step5_YourStory,
  Step6_ContactInfo,
} from './steps';

const STEPS = [
  Step1_AboutYou,
  Step2_YourDreams,
  Step3_RealityCheck,
  Step4_AcademicArsenal,
  Step5_YourStory,
  Step6_ContactInfo,
];

function FormApp() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { currentStep, isSubmitted } = state;
  
  // Handle form submission
  const handleSubmit = () => {
    // Validate required fields (name, email, phone are mandatory)
    const { fullName, email, phone } = state.answers;
    
    if (!fullName || !email || !phone) {
      // Validation will be handled by the step itself
      return;
    }
    
    // Submit the form
    dispatch({ type: ActionTypes.SUBMIT_FORM });
  };
  
  // Show results page after form submission
  if (isSubmitted) {
    return <ResultsPage />;
  }
  
  // Get current step component (currentStep is 1-based, array is 0-based)
  const stepIndex = currentStep - 1;
  const CurrentStepComponent = STEPS[stepIndex] || Step1_AboutYou;
  
  return (
    <FormContainer totalSteps={STEPS.length} onSubmit={handleSubmit}>
      <AnimatePresence mode="wait">
        <CurrentStepComponent key={currentStep} />
      </AnimatePresence>
    </FormContainer>
  );
}

export default function App() {
  return (
    <FormProvider>
      <FormApp />
    </FormProvider>
  );
}
