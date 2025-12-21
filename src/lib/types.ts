// ============================================
// BIONEXUS TYPE DEFINITIONS
// ============================================

export type UserRole = 'ALUNO' | 'AFILIADO';

export type ProfessionalType = 'PERSONAL' | 'NUTRICIONISTA';

export type SubscriptionStatus = 'ACTIVE' | 'INACTIVE' | 'CANCELLED';

export type DifficultyLevel = 'INICIANTE' | 'INTERMEDIARIO' | 'AVANCADO';

export type MealType = 'CAFE' | 'ALMOCO' | 'JANTAR' | 'LANCHE';

export type DetectionMethod = 'MANUAL' | 'BARCODE' | 'VISION_AI';

export type AudioType = 'BINAURAL' | 'MEDITACAO' | 'NATUREZA';

// ============================================
// DATABASE MODELS
// ============================================

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  user_role: UserRole;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface QuizResponse {
  id: string;
  user_id: string;
  preferences: {
    goal?: string;
    fitnessLevel?: string;
    dietaryRestrictions?: string[];
    workoutPreference?: string;
    availableTime?: string;
    injuries?: string;
    sleepQuality?: string;
    stressLevel?: string;
    motivation?: string;
    budget?: string;
  };
  fitness_level?: string;
  goals?: string[];
  dietary_restrictions?: string[];
  completed_at: string;
}

export interface Affiliate {
  id: string;
  user_id: string;
  professional_type: ProfessionalType;
  registration_number: string;
  registration_verified: boolean;
  commission_rate: number;
  total_students: number;
  mrr: number;
  created_at: string;
}

export interface Subscription {
  id: string;
  student_id: string;
  affiliate_id?: string;
  plan_type: string;
  status: SubscriptionStatus;
  monthly_value: number;
  commission_amount?: number;
  started_at: string;
  cancelled_at?: string;
}

export interface Workout {
  id: string;
  title: string;
  description?: string;
  difficulty_level: DifficultyLevel;
  duration_minutes?: number;
  exercises: Exercise[];
  tags?: string[];
  created_by?: string;
  is_ai_generated: boolean;
  created_at: string;
}

export interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  duration?: number;
  rest?: number;
  notes?: string;
}

export interface UserWorkout {
  id: string;
  user_id: string;
  workout_id: string;
  assigned_by?: string;
  scheduled_date?: string;
  completed: boolean;
  completed_at?: string;
  created_at: string;
}

export interface NutritionRecipe {
  id: string;
  title: string;
  description?: string;
  ingredients: Ingredient[];
  macros: Macros;
  micros?: Micros;
  tags?: string[];
  image_url?: string;
  created_by?: string;
  created_at: string;
}

export interface Ingredient {
  name: string;
  quantity: string;
  unit: string;
}

export interface Macros {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface Micros {
  [key: string]: number;
}

export interface FoodLog {
  id: string;
  user_id: string;
  meal_type: MealType;
  food_name: string;
  macros: Macros;
  logged_at: string;
  detection_method: DetectionMethod;
}

export interface SleepLog {
  id: string;
  user_id: string;
  sleep_date: string;
  sleep_start: string;
  sleep_end: string;
  duration_hours: number;
  quality_score: number;
  source?: string;
  created_at: string;
}

export interface AudioLibrary {
  id: string;
  title: string;
  audio_type: AudioType;
  subcategory?: string;
  duration_minutes?: number;
  file_url: string;
  thumbnail_url?: string;
  description?: string;
  created_at: string;
}

export interface Commission {
  id: string;
  affiliate_id: string;
  subscription_id: string;
  amount: number;
  period_month: number;
  period_year: number;
  paid: boolean;
  paid_at?: string;
  created_at: string;
}
