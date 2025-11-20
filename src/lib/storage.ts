// Local Storage utilities for Health & Fitness App

import { UserData, UserProfile, Progress } from './types';

const STORAGE_KEY = 'health-fitness-app-data';

export const getStoredData = (): UserData => {
  if (typeof window === 'undefined') {
    return {
      profile: null,
      progress: [],
      completedWorkouts: [],
      favoriteRecipes: [],
    };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }

  return {
    profile: null,
    progress: [],
    completedWorkouts: [],
    favoriteRecipes: [],
  };
};

export const saveUserProfile = (profile: UserProfile): void => {
  if (typeof window === 'undefined') return;

  try {
    const data = getStoredData();
    data.profile = profile;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving profile:', error);
  }
};

export const addProgress = (progress: Progress): void => {
  if (typeof window === 'undefined') return;

  try {
    const data = getStoredData();
    data.progress.push(progress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

export const markWorkoutComplete = (workoutId: string): void => {
  if (typeof window === 'undefined') return;

  try {
    const data = getStoredData();
    if (!data.completedWorkouts.includes(workoutId)) {
      data.completedWorkouts.push(workoutId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch (error) {
    console.error('Error marking workout complete:', error);
  }
};

export const toggleFavoriteRecipe = (recipeId: string): void => {
  if (typeof window === 'undefined') return;

  try {
    const data = getStoredData();
    const index = data.favoriteRecipes.indexOf(recipeId);
    
    if (index > -1) {
      data.favoriteRecipes.splice(index, 1);
    } else {
      data.favoriteRecipes.push(recipeId);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error toggling favorite:', error);
  }
};

export const clearAllData = (): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
