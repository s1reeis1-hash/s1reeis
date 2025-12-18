export interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  weight_g: number;
  description?: string;
  emoji?: string;
}

export interface NutritionAnalysis {
  items: FoodItem[];
  total_calories: number;
  total_protein: number;
  total_fat: number;
  total_carbs: number;
  summary: string;
  health_score: number; // 0 to 100
  glycemic_rating: 'Low' | 'Medium' | 'High';
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}