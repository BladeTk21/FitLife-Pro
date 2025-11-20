// Types for Health & Fitness App

export type Goal = 'weight-loss' | 'muscle-gain' | 'maintenance' | 'endurance';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';
export type DietType = 'balanced' | 'low-carb' | 'high-protein' | 'vegetarian' | 'vegan';

export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  height: number;
  goal: Goal;
  fitnessLevel: FitnessLevel;
  dietType: DietType;
  onboardingComplete: boolean;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  time: string;
  description: string;
}

export interface DietPlan {
  id: string;
  name: string;
  goal: Goal;
  dietType: DietType;
  dailyCalories: number;
  meals: Meal[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  duration?: string;
  description: string;
  difficulty: FitnessLevel;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  level: FitnessLevel;
  duration: string;
  exercises: Exercise[];
  restBetweenSets: string;
}

export interface Recipe {
  id: string;
  name: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  calories: number;
  protein: number;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export interface Progress {
  date: string;
  weight?: number;
  workoutCompleted?: boolean;
  mealsFollowed?: number;
  notes?: string;
}

export interface UserData {
  profile: UserProfile | null;
  progress: Progress[];
  completedWorkouts: string[];
  favoriteRecipes: string[];
}
