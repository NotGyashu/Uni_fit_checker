import { useSwipeable } from 'react-swipeable';
import { useFormNavigation } from '../../hooks/useFormNavigation';
import { useFieldValidation } from '../../hooks/useFieldValidation';

export default function SwipeHandler({ children }) {
  const { goToNext, goToPrevious, canGoPrevious, currentStep } = useFormNavigation();
  const { validateStep } = useFieldValidation();
  
  const handlers = useSwipeable({
    onSwipedLeft: () => {
      if (validateStep(currentStep)) {
        goToNext();
      }
    },
    onSwipedRight: () => {
      if (canGoPrevious) {
        goToPrevious();
      }
    },
    preventScrollOnSwipe: true,
    trackMouse: false,
    delta: 50,
    swipeDuration: 500,
  });
  
  return (
    <div {...handlers} className="touch-pan-y">
      {children}
    </div>
  );
}
