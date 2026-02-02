import { useCallback, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { useFormContext } from '../context/FormContext';

export function useConfetti() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const timeoutRef = useRef(null);
  
  // Clean up confetti after showing
  useEffect(() => {
    if (state.showConfetti) {
      timeoutRef.current = setTimeout(() => {
        dispatch({ type: ActionTypes.HIDE_CONFETTI });
      }, 3000);
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [state.showConfetti, dispatch, ActionTypes]);
  
  const triggerMilestoneConfetti = useCallback(() => {
    // Side cannons
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };
    
    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        particleCount: Math.floor(count * particleRatio),
        spread: 26,
        startVelocity: 55,
        colors: ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'],
        ...opts,
      });
    }
    
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);
  
  const triggerCompletionConfetti = useCallback(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
      startVelocity: 30, 
      spread: 360, 
      ticks: 60, 
      zIndex: 9999,
      colors: ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#FFD700'],
    };
    
    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }
    
    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      
      const particleCount = 50 * (timeLeft / duration);
      
      // Multiple bursts from different positions
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, []);
  
  const triggerSmallCelebration = useCallback(() => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#6366F1', '#8B5CF6', '#EC4899'],
      zIndex: 9999,
    });
  }, []);
  
  return {
    showConfetti: state.showConfetti,
    milestoneReached: state.milestoneReached,
    triggerMilestoneConfetti,
    triggerCompletionConfetti,
    triggerSmallCelebration,
  };
}
