/**
 * Contracts and Interfaces for Chasqui LiveOps, Altitudinal Stamina & Ayni Exchange
 * Rigorous typings for retention loops, hybrid monetization, and ethnobotanical mechanics
 */

export type ChasquiRegion = 'Amazonía' | 'Valles' | 'Altiplano';

export type ChasquiRequirementType =
  | 'gather_superfood'
  | 'solve_trivia'
  | 'synthesize_recipe';

export interface ChasquiReward {
  xp: number;
  ingredientId?: string;
  ingredientName?: string;
  ingredientEmoji?: string;
  grams?: number;
  rareSeed?: {
    id: string;
    name: string;
    region: ChasquiRegion;
    description: string;
    germinationBonusXP: number;
  };
}

export interface DailyChasquiMission {
  id: string;
  title: string;
  description: string;
  targetRegion: ChasquiRegion;
  requirementType: ChasquiRequirementType;
  progress: number;
  threshold: number;
  completed: boolean;
  claimed: boolean;
  reward: ChasquiReward;
}

export interface AltitudeStaminaState {
  currentStamina: number; // 0 to 100
  maxStamina: number; // 100
  lastDrainTimestamp: number;
  lastRegenTimestamp: number;
  hypoxiaMultiplier: number; // 1.0 (Amazonía) to 2.8 (>3000m Altiplano)
  isDepleted: boolean;
  remediesUsedToday: number;
  adsWatchedToday: number;
}

export interface ChasquiLiveOpsState {
  dateKey: string; // YYYY-MM-DD
  missions: DailyChasquiMission[];
  streakDays: number;
  streakMultiplier: number; // 1.0x to 2.5x max
  isStreakAtRisk: boolean;
  lastActiveDate: string;
  allMissionsBonusClaimed: boolean;
  stamina: AltitudeStaminaState;
}

export interface AyniContact {
  id: string;
  name: string;
  title: string;
  region: ChasquiRegion;
  community: string;
  altitudeMeters: number;
  avatarEmoji: string;
  favoredIngredientId: string;
  favoredIngredientName: string;
  favoredIngredientEmoji: string;
  giftReceivedToday: boolean;
  reciprocalReward?: {
    ingredientId: string;
    ingredientName: string;
    emoji: string;
    grams: number;
    xp: number;
    thankYouMessage: string;
  } | null;
}

export interface AyniExchangeState {
  dateKey: string;
  contacts: AyniContact[];
  totalGiftsSentToday: number;
  dailyChestClaimed: boolean;
  communityKarma: number;
}
