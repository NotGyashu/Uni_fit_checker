import { useMemo } from 'react';
import { useFormContext } from '../context/FormContext';
import { achievements } from '../data/achievements';

export function useAchievements() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { answers, unlockedAchievements, startTime, isSubmitted } = state;
  
  // Check for new achievements
  const checkAchievements = useMemo(() => {
    const newlyUnlocked = [];
    
    achievements.forEach((achievement) => {
      if (!unlockedAchievements.includes(achievement.id)) {
        const meta = {
          startTime,
          completionTime: startTime ? Date.now() - new Date(startTime).getTime() : null,
          isSubmitted,
        };
        
        if (achievement.trigger(answers, meta)) {
          newlyUnlocked.push(achievement);
        }
      }
    });
    
    return newlyUnlocked;
  }, [answers, unlockedAchievements, startTime, isSubmitted]);
  
  // Get all unlocked achievements with details
  const unlockedAchievementDetails = useMemo(() => {
    return achievements.filter((a) => unlockedAchievements.includes(a.id));
  }, [unlockedAchievements]);
  
  // Unlock an achievement
  const unlockAchievement = (achievementId) => {
    dispatch({ type: ActionTypes.UNLOCK_ACHIEVEMENT, payload: achievementId });
  };
  
  return {
    achievements,
    checkAchievements,
    unlockedAchievements: unlockedAchievementDetails,
    unlockAchievement,
    totalAchievements: achievements.length,
    unlockedCount: unlockedAchievements.length,
  };
}
