/**
 * NutriAndina Bolivia - Domain Type Definitions
 * Types for Andean genetic nutrition, Bolivian endemic superfoods,
 * gamification, interactive recipes, and community features.
 */

export type IngredientCategory =
  | 'granos'
  | 'tuberculos'
  | 'leguminosas'
  | 'frutas_bayas'
  | 'hierbas_aromaticas'
  | 'semillas_frutos_secos'
  | 'especiales';

export type AndeanHealthGoal =
  | 'oxigenacion_altura'
  | 'control_glucemico'
  | 'microbioma_ancestral'
  | 'fuerza_vital'
  | 'longevidad_antioxidante';

export interface GoalDefinition {
  id: AndeanHealthGoal;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string;
  keyNutrients: string[];
}

export interface MacroNutrients {
  calories: number; // per 100g
  protein: number; // grams
  carbohydrates: number; // grams
  fiber: number; // grams
  fats: number; // grams
}

export interface MicroNutrients {
  ironMg: number; // Hierro
  calciumMg: number; // Calcio
  magnesiumMg: number; // Magnesio
  zincMg: number; // Zinc
  vitaminCMg: number; // Vitamina C
  potassiumMg: number; // Potasio
  anthocyaninsMg?: number; // Antocianinas / Antioxidantes
}

export type AndeanBenefitCategory =
  | 'energia_altura'       // Energía para la Altura y Oxigenación
  | 'salud_digestiva'      // Salud Digestiva y Microbioma Ancestral
  | 'fortaleza_inmune'     // Fortaleza Inmunológica y Antioxidante
  | 'fuerza_vital'         // Fuerza Muscular y Recuperación
  | 'control_metabolico';  // Control Glucémico y Salud Cardiovascular

export interface BenefitDefinition {
  id: AndeanBenefitCategory;
  title: string;
  shortTitle: string;
  badgeLabel: string;
  iconName: string;
  colorClass: string;
  borderClass: string;
  bgClass: string;
  textClass: string;
  description: string;
  scientificFocus: string;
}

export interface ScientificValidation {
  summary: string;
  laboratoryEvidence: string;
  /** Lo que la evidencia todavía no demuestra, y las precauciones. */
  openQuestions: string;
}

export interface AcademicSource {
  title: string;
  authors: string;
  journal: string;
  year: number;
  doiOrUrl: string;
  keyFinding: string;
}

export interface AndeanIngredient {
  id: string;
  name: string;
  scientificName: string;
  quechuaAymaraName?: string;
  category: IngredientCategory;
  regionBolivia: string; // e.g. "Salar de Uyuni, Oruro y Potosí"
  altitudeRange: string; // e.g. "3.600 - 4.200 msnm"
  isEndemicBolivia: boolean;
  isWildcard?: boolean; // Planta de uso ritual; solo da un bono de XP
  wildcardBonusPercent?: number; // e.g. 10
  description: string;
  culinaryTradition: string;
  macros: MacroNutrients;
  micros: MicroNutrients;
  resistantStarchIndex: number; // 0 to 100 (almidón resistente)
  glycemicIndex: number; // 0 to 100 (bajo es < 55)
  // Specific dynamic benefit analysis for each goal
  goalAnalyses: Record<AndeanHealthGoal, {
    score: number; // 0 to 100 score
    headline: string;
    scientificMechanism: string;
  }>;
  unlockedByDefault: boolean;
  badgeToUnlock?: string;
  imageEmoji: string;
  imageUrl: string;
  specificBenefits: AndeanBenefitCategory[];
  scientificValidation?: ScientificValidation;
  academicSources?: AcademicSource[];
}

export interface RecipeStep {
  order: number;
  actionText: string;
  technique: 'lavado' | 'tostado' | 'batan' | 'hervido' | 'emulsion' | 'reposo';
  durationSeconds: number;
  tipAndino: string;
}

export interface RecipeIngredientRequirement {
  ingredientId: string;
  amountGrams: number;
  isKeySuperfood: boolean;
}

export interface AndeanRecipe {
  id: string;
  title: string;
  nativeTitle?: string;
  departmentOrigin: string; // La Paz, Cochabamba, Oruro, etc.
  difficulty: 'Fácil' | 'Intermedio' | 'Ancestral';
  prepTimeMinutes: number;
  servings: number;
  description: string;
  healthGoalsTargeted: AndeanHealthGoal[];
  requiredIngredients: RecipeIngredientRequirement[];
  steps: RecipeStep[];
  culturalHistory: string;
  geneticBenefitsSummary: string;
  isCommunityCreated?: boolean;
  authorName?: string;
  authorRegion?: string;
  authorAvatarId?: string;
  likesCount?: number;
  publishedAt?: string;
  imageUrl?: string;
  artisanalElements?: string[];
  collaborators?: string[];
}

export interface GamificationBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'superfood' | 'altitude' | 'mastery' | 'community';
  unlockedAt: string | null;
  xpReward: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  geneticLink?: string;
  relatedIngredientId?: string;
  dailyLifeScenario?: string;
  dailyLifeTip?: string;
  situation?: string;
  practicalTip?: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  type: 'plate_balance' | 'trivia' | 'recipe_cook' | 'pantry_explore';
  goalFocus: AndeanHealthGoal;
  description: string;
  requirementsSummary: string;
  xpReward: number;
  completed: boolean;
  targetAltitudeMeters: number;
}

export interface LeaderboardPlayer {
  id: string;
  name: string;
  avatarSeed: string;
  avatarId?: string;
  city: string;
  department: string;
  altitudeMeters: number;
  level: number;
  title: string;
  points: number;
  badgesCount: number;
  favoriteSuperfood: string;
  isCurrentUser?: boolean;
}

export interface MealHistoryLog {
  id: string;
  timestamp: string;
  recipeId: string;
  recipeTitle: string;
  totalCalories: number;
  proteinTotal: number;
  carbsTotal: number;
  fatsTotal: number;
  fiberTotal: number;
  ironTotal: number;
  vitaminCTotal: number;
  altitudeEfficiencyScore: number;
  healthGoalsAchieved: AndeanHealthGoal[];
  notes?: string | undefined;
}

export type ThemeModeSetting = 'auto' | 'textile' | 'standard';
export type ResolvedTheme = 'textile' | 'standard';

export interface ThemeStatus {
  modeSetting: ThemeModeSetting;
  resolvedTheme: ResolvedTheme;
  currentLocalHour: number;
  currentLocalMinute: number;
  isDaytime: boolean;
  scheduleDescription: string;
}

/** Last answer to a trivia question. `correct` stays true once its XP has been paid. */
export interface TriviaAnswerRecord {
  date: string; // YYYY-MM-DD
  correct: boolean;
}

export interface UserGameState {
  playerName: string;
  playerCity: string;
  playerAltitudeMeters: number;
  avatarId: string;
  activeGoal: AndeanHealthGoal;
  xp: number;
  level: number;
  levelTitle: string;
  currentStreak: number;
  lastActiveDate: string;
  unlockedIngredients: string[];
  pantryStock: Record<string, number>; // ingredientId -> grams available
  unlockedBadges: string[];
  completedChallengeIds: string[];
  savedRecipeIds: string[];
  customRecipes: AndeanRecipe[];
  mealHistory: MealHistoryLog[];
  notificationsEnabled: boolean;
  notificationReminderHour: number; // e.g. 12 (12:00)
  hasCompletedOnboarding?: boolean;
  themeSetting?: ThemeModeSetting;
  offlineSuperfoodIds?: string[];
  exploredSectorIds?: string[];
  discoveredProductIds?: string[];
  currentSectorId?: string;
  clearedNodeIds?: string[];
  triviaAnswers?: Record<string, TriviaAnswerRecord>;
  activePerk?: { id: string; name: string; description: string; effectType: string; magnitudePercent: number; expiresAtTimestamp?: number } | null | undefined;
  schemaVersion?: number;
}

export type CelebrationType = 'challenge_completed' | 'ingredient_unlocked';

export interface CelebrationData {
  id: string;
  type: CelebrationType;
  title: string;
  subtitle: string;
  xpReward: number;
  emoji?: string;
  iconName?: string;
  categoryLabel?: string;
  detailHighlight?: string;
  biologicalPraise?: string;
  culturalNote?: string;
  actionTab?: 'pantry' | 'kitchen' | 'challenges' | 'guides' | 'exploration';
  actionLabel?: string;
}

export * from './aiNutrition';

