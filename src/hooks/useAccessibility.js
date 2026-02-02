import { useEffect, useRef, useCallback } from 'react';

export function useAccessibility() {
  const stepRef = useRef(null);
  const announcementRef = useRef(null);
  
  // Focus management - focus first interactive element when step changes
  const focusFirstElement = useCallback(() => {
    if (stepRef.current) {
      const firstFocusable = stepRef.current.querySelector(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (firstFocusable) {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
          firstFocusable.focus();
        }, 100);
      }
    }
  }, []);
  
  // Announce to screen readers
  const announce = useCallback((message, priority = 'polite') => {
    if (announcementRef.current) {
      announcementRef.current.setAttribute('aria-live', priority);
      announcementRef.current.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        if (announcementRef.current) {
          announcementRef.current.textContent = '';
        }
      }, 1000);
    }
  }, []);
  
  // Keyboard navigation helpers
  const handleArrowNavigation = useCallback((e, options, currentIndex, onSelect) => {
    let newIndex = currentIndex;
    
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        newIndex = (currentIndex + 1) % options.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        newIndex = currentIndex === 0 ? options.length - 1 : currentIndex - 1;
        break;
      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        newIndex = options.length - 1;
        break;
      default:
        return;
    }
    
    if (newIndex !== currentIndex) {
      onSelect(options[newIndex]);
    }
  }, []);
  
  // Create live region component props
  const liveRegionProps = {
    ref: announcementRef,
    'aria-live': 'polite',
    'aria-atomic': 'true',
    className: 'sr-only',
  };
  
  return {
    stepRef,
    focusFirstElement,
    announce,
    handleArrowNavigation,
    liveRegionProps,
  };
}
