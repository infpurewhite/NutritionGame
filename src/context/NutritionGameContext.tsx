import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  AndeanHealthGoal,
  AndeanIngredient,
  AndeanRecipe,
  GamificationBadge,
  LeaderboardPlayer,
  MealHistoryLog,
  UserGameState,
  CelebrationData,
  ThemeModeSetting,
  ResolvedTheme,
  ThemeStatus,
} from '../types/nutrition';
import { BOLIVIAN_SUPERFOODS, ANDEAN_HEALTH_GOALS } from '../data/andeanIngredients';
import { BOLIVIAN_INTERACTIVE_RECIPES } from '../data/defaultRecipes';
import { BOLIVIAN_COLLABORATIVE_RECIPES } from '../data/collaborativeRecipesData';
import { GAMIFICATION_BADGES, LEVEL_TIERS, DAILY_CHALLENGES } from '../data/challengesData';
import { INITIAL_COMMUNITY_PLAYERS } from '../data/leaderboardData';
import { useNotifications, AppNotification } from '../hooks/useNotifications';
import {
  sendDailyGoalPushReminder,
  sendAltitudeHydrationPushAlert,
} from '../services/nutritionPushService';
import { getTodayKey, recordQuestAction } from '../utils/dailyQuestsManager';
import { evaluateTriviaAnswer } from '../utils/learningRewards';
import { recoverKoaPrizes } from '../utils/pantryMigration';
import {
  saveOfflineProgress,
  loadOfflineProgressFromIDB,
} from '../utils/offlineStorageGuard';

export const SCHEMA_VERSION = 2;

export interface ClearNodeSuccessPayload {
  sectorId: string;
  superfoodId: string;
  rewardedRecipeId?: string | null;
  xpAmount?: number;
  pantryGrams?: number;
}

export type NutritionGameAction =
  | { type: 'CLEAR_NODE_SUCCESS'; payload: ClearNodeSuccessPayload };

export const SUPERFOOD_BADGE_MAP: Record<string, string> = {
  quinua_real: 'guardian_quinua',
  canahua: 'maestro_canahua',
  tarwi_chocho: 'protector_tarwi',
  chuno_tunta: 'alquimista_chuno',
  maca_andina: 'alquimista_maca',
  yacon_boliviano: 'guardian_yacon',
  achachairu: 'descubridor_achachairu',
  amaranto_kiwicha: 'maestro_amaranto',
  chia_chiquitana: 'maestro_omega3',
  copoazu: 'explorador_amazonico',
  castana_amazonica: 'guardia_castana',
  camu_camu: 'campeon_vitamina_c',
};

const STORAGE_KEY = 'nutriandina_bolivia_state_v1';
const COMMUNITY_RECIPES_KEY = 'nutriandina_community_recipes_v1';
const BROADCAST_CHANNEL_NAME = 'nutriandina_realtime_feed';

interface NutritionGameContextType {
  state: UserGameState;
  activeGoalDef: typeof ANDEAN_HEALTH_GOALS[0];
  allIngredients: AndeanIngredient[];
  allRecipes: AndeanRecipe[];
  allBadges: GamificationBadge[];
  leaderboard: LeaderboardPlayer[];
  recentBadgeUnlocked: GamificationBadge | null;
  clearRecentBadge: () => void;
  recentCelebration: CelebrationData | null;
  clearCelebration: () => void;
  triggerCelebration: (data: CelebrationData) => void;
  // Overworld Exploration & Progression
  clearedNodes: string[];
  clearNodeSuccess: (payload: ClearNodeSuccessPayload) => void;
  dispatch: (action: NutritionGameAction) => void;
  // Actions
  setActiveGoal: (goal: AndeanHealthGoal) => void;
  updatePlayerProfile: (name: string, city: string, altitudeMeters: number, avatarId?: string) => void;
  setPlayerAvatar: (avatarId: string) => void;
  addXP: (amount: number, reason?: string) => void;
  unlockIngredient: (ingredientId: string) => void;
  modifyPantryStock: (ingredientId: string, deltaGrams: number) => void;
  batchDeductPantryStock: (items: { ingredientId: string; amountGrams: number }[]) => void;
  setPantryStock: (ingredientId: string, grams: number) => void;
  clearPantryStock: (ingredientId: string) => void;
  checkAndUnlockBadge: (badgeId: string) => void;
  saveRecipeToBook: (recipeId: string) => void;
  completeChallenge: (challengeId: string) => void;
  /** Stores the answer and returns the XP paid (0 for repeats and same-day retries). */
  recordTriviaAnswer: (questionId: string, correct: boolean, xpReward: number, reason: string) => number;
  recordCookedMeal: (recipe: AndeanRecipe, notes?: string) => MealHistoryLog;
  publishCommunityRecipe: (recipe: Omit<AndeanRecipe, 'id' | 'isCommunityCreated' | 'publishedAt' | 'likesCount'>) => AndeanRecipe;
  likeCommunityRecipe: (recipeId: string) => void;
  importRecipeByCode: (codeString: string) => { success: boolean; message: string; recipe?: AndeanRecipe };
  exportRecipeCode: (recipe: AndeanRecipe) => string;
  triggerAltitudeHydrationReminder: () => void;
  triggerDailyNutritionGoalReminder: () => Promise<void>;
  setNotificationReminderHour: (hour: number) => void;
  isServiceWorkerActive: boolean;
  isPushSupported: boolean;
  notificationPermission: NotificationPermission;
  sendNotification: (title: string, body: string, category?: 'reminder' | 'achievement' | 'challenge' | 'community') => void;
  inAppNotifications: AppNotification[];
  clearNotification: (id: string) => void;
  toggleNotifications: (enabled: boolean) => Promise<boolean>;
  resetToDefault: () => void;
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  completeOnboarding: () => void;
  isChasquiQuestsOpen: boolean;
  setIsChasquiQuestsOpen: (open: boolean) => void;
  // Bolivian Exploration Journey
  currentSectorId: string;
  setCurrentSectorId: (sectorId: string) => void;
  markSectorExplored: (sectorId: string, xpReward?: number) => void;
  markProductDiscovered: (productId: string, pantryGrams?: number, xpReward?: number) => void;
  // Offline Superfoods Library
  offlineSuperfoodIds: string[];
  toggleOfflineSuperfood: (ingredientId: string) => void;
  isSuperfoodOffline: (ingredientId: string) => boolean;
  markAllSuperfoodsOffline: () => void;
  clearAllOfflineSuperfoods: () => void;
  // Theme and Time Synchronization
  themeSetting: ThemeModeSetting;
  resolvedTheme: ResolvedTheme;
  themeStatus: ThemeStatus;
  setThemeSetting: (setting: ThemeModeSetting) => void;
  toggleThemePreview: () => void;
}

const DEFAULT_STATE: UserGameState = {
  playerName: 'Viajero del Altiplano',
  playerCity: 'La Paz',
  playerAltitudeMeters: 3640,
  avatarId: 'oso_jukumari',
  activeGoal: 'oxigenacion_altura',
  xp: 180,
  level: 1,
  levelTitle: 'Kallampa (Brote Andino)',
  currentStreak: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  unlockedIngredients: [
    'quinua_real',
    'canahua',
    'tarwi_chocho',
    'chuno_tunta',
    'tumbo_andino',
    'muna_khoa',
    'mani_criollo',
    'papa_huaycha',
    'wakataya_huacatay',
    'chirimoya_valle',
    'oca_andina',
    'aji_nativo_padilla',
  ],
  pantryStock: {
    quinua_real: 500,
    canahua: 400,
    tarwi_chocho: 350,
    chuno_tunta: 600,
    tumbo_andino: 300,
    muna_khoa: 100,
    mani_criollo: 450,
    papa_huaycha: 800,
    wakataya_huacatay: 120,
    chirimoya_valle: 400,
    oca_andina: 600,
    aji_nativo_padilla: 150,
  },
  unlockedBadges: [],
  completedChallengeIds: [],
  savedRecipeIds: ['pesque_quinua_tarwi', 'sopa_mani_canahua'],
  customRecipes: [],
  mealHistory: [],
  notificationsEnabled: true,
  notificationReminderHour: 13,
  hasCompletedOnboarding: false,
  themeSetting: 'auto',
  offlineSuperfoodIds: [
    'quinua_real',
    'canahua',
    'tarwi_chocho',
    'chuno_tunta',
    'tumbo_andino',
    'maca_andina',
    'yacon_andino',
    'camu_camu',
  ],
  exploredSectorIds: ['sector_uyuni_salina'],
  discoveredProductIds: ['quinua_real'],
  currentSectorId: 'sector_uyuni_salina',
  clearedNodeIds: [],
  schemaVersion: SCHEMA_VERSION,
};

const NutritionGameContext = createContext<NutritionGameContextType | undefined>(undefined);

// Safe UTF-8 Base64 Helpers
function safeUtf8ToBase64(str: string): string {
  try {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  } catch {
    return '';
  }
}

function safeBase64ToUtf8(base64: string): string {
  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return '';
  }
}

export const NutritionGameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserGameState>(() => {
    try {
      if (typeof window === 'undefined') {
        return { ...DEFAULT_STATE, clearedNodeIds: [], schemaVersion: SCHEMA_VERSION };
      }
      const saved = localStorage.getItem(STORAGE_KEY);

      // Legacy migration from 'nutriandina_cleared_nodes'
      let legacyClearedNodes: string[] = [];
      try {
        const legacyVal = localStorage.getItem('nutriandina_cleared_nodes');
        if (legacyVal) {
          const parsedLegacy = JSON.parse(legacyVal);
          if (Array.isArray(parsedLegacy)) {
            legacyClearedNodes = parsedLegacy.filter(
              (id): id is string => typeof id === 'string' && id.trim().length > 0
            );
          }
        }
      } catch {
        // ignore legacy parse error
      }

      if (saved) {
        const parsed = JSON.parse(saved);
        const existingCleared = Array.isArray(parsed.clearedNodeIds) ? parsed.clearedNodeIds : [];
        const mergedClearedNodes = Array.from(new Set([...existingCleared, ...legacyClearedNodes]));

        return recoverKoaPrizes({
          ...DEFAULT_STATE,
          ...parsed,
          clearedNodeIds: mergedClearedNodes,
          schemaVersion: SCHEMA_VERSION,
        });
      } else if (legacyClearedNodes.length > 0) {
        return {
          ...DEFAULT_STATE,
          clearedNodeIds: legacyClearedNodes,
          schemaVersion: SCHEMA_VERSION,
        };
      }
    } catch {
      // Fallback
    }
    return { ...DEFAULT_STATE, clearedNodeIds: [], schemaVersion: SCHEMA_VERSION };
  });

  // Clean up legacy storage key on mount once migrated
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('nutriandina_cleared_nodes');
      }
    } catch {
      // ignore
    }
  }, []);

  const [communityRecipes, setCommunityRecipes] = useState<AndeanRecipe[]>(() => {
    try {
      const saved = localStorage.getItem(COMMUNITY_RECIPES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(parsed.map((r: AndeanRecipe) => r.id));
          const missingCollaborative = BOLIVIAN_COLLABORATIVE_RECIPES.filter((r) => !existingIds.has(r.id));
          return [...parsed, ...missingCollaborative];
        }
      }
    } catch {
      // fallback
    }
    return BOLIVIAN_COLLABORATIVE_RECIPES;
  });

  const [recentBadgeUnlocked, setRecentBadgeUnlocked] = useState<GamificationBadge | null>(null);
  const [recentCelebration, setRecentCelebration] = useState<CelebrationData | null>(null);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return !parsed.hasCompletedOnboarding;
      }
    } catch {
      // fallback
    }
    return true;
  });

  const [isChasquiQuestsOpen, setIsChasquiQuestsOpen] = useState<boolean>(false);

  const completeOnboarding = useCallback(() => {
    setIsOnboardingOpen(false);
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
    }));
  }, []);

  // Real-time user local time clock tracking for automatic day/night theme transitions
  const [localTime, setLocalTime] = useState<{ hour: number; minute: number }>(() => {
    const now = new Date();
    return { hour: now.getHours(), minute: now.getMinutes() };
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setLocalTime({ hour: now.getHours(), minute: now.getMinutes() });
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Solar hours in Andean culture:
  // 06:00 - 18:59: Tata Inti (Solar day) -> Diseño Textil Andino (Aguayo ceremonial woven ribbons)
  // 19:00 - 05:59: Mama Killa (Lunar night) -> Tema Estándar (Sobrio, minimalista y descansado)
  const isDaytime = localTime.hour >= 6 && localTime.hour < 19;
  const themeSetting = state.themeSetting || 'auto';
  const [previewOverride, setPreviewOverride] = useState<ResolvedTheme | null>(null);

  const resolvedTheme: ResolvedTheme = useMemo(() => {
    if (previewOverride) return previewOverride;
    if (themeSetting === 'textile') return 'textile';
    if (themeSetting === 'standard') return 'standard';
    return isDaytime ? 'textile' : 'standard';
  }, [previewOverride, themeSetting, isDaytime]);

  const themeStatus: ThemeStatus = useMemo(() => {
    const hourStr = String(localTime.hour).padStart(2, '0');
    const minStr = String(localTime.minute).padStart(2, '0');
    const timeFormatted = `${hourStr}:${minStr}`;

    let scheduleDescription = '';
    if (themeSetting === 'auto') {
      if (isDaytime) {
        scheduleDescription = `Horario Solar Inti (${timeFormatted}) • Diseño Textil Andino activo (06:00 - 18:59)`;
      } else {
        scheduleDescription = `Horario Nocturno Killa (${timeFormatted}) • Tema Estándar activo (19:00 - 05:59)`;
      }
    } else if (themeSetting === 'textile') {
      scheduleDescription = 'Diseño Textil Andino fijado manualmente (Aguayo permanente)';
    } else {
      scheduleDescription = 'Tema Estándar fijado manualmente (Minimalista permanente)';
    }

    return {
      modeSetting: themeSetting,
      resolvedTheme,
      currentLocalHour: localTime.hour,
      currentLocalMinute: localTime.minute,
      isDaytime,
      scheduleDescription,
    };
  }, [localTime, themeSetting, isDaytime, resolvedTheme]);

  // Synchronize CSS class on HTML document root
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (resolvedTheme === 'textile') {
      root.classList.add('theme-andean-textile');
      root.classList.remove('theme-standard');
    } else {
      root.classList.add('theme-standard');
      root.classList.remove('theme-andean-textile');
    }
  }, [resolvedTheme]);

  const setThemeSetting = useCallback((setting: ThemeModeSetting) => {
    setPreviewOverride(null);
    setState((prev) => ({
      ...prev,
      themeSetting: setting,
    }));
  }, []);

  const toggleThemePreview = useCallback(() => {
    setPreviewOverride((prev) => {
      const current = prev || resolvedTheme;
      return current === 'textile' ? 'standard' : 'textile';
    });
  }, [resolvedTheme]);

  const {
    sendNotification,
    inAppNotifications,
    clearNotification,
    requestPermission,
    isServiceWorkerActive,
    isPushSupported,
    permission: notificationPermission,
  } = useNotifications();

  // Hydrate from IndexedDB if localStorage was evicted in offline/low-memory environments
  useEffect(() => {
    try {
      const hasLocal = typeof window !== 'undefined' && Boolean(window.localStorage.getItem(STORAGE_KEY));
      if (!hasLocal) {
        loadOfflineProgressFromIDB<UserGameState>(STORAGE_KEY).then((idbState) => {
          if (idbState && typeof idbState === 'object') {
            setState((prev) =>
              recoverKoaPrizes({
                ...prev,
                ...idbState,
                schemaVersion: SCHEMA_VERSION,
              })
            );
          }
        });
      }
    } catch {
      // ignore hydration errors
    }
  }, []);

  // Save main state deterministically to both localStorage and IndexedDB
  useEffect(() => {
    void saveOfflineProgress(STORAGE_KEY, state);
  }, [state]);

  // Save community recipes deterministically to both localStorage and IndexedDB
  useEffect(() => {
    void saveOfflineProgress(COMMUNITY_RECIPES_KEY, communityRecipes);
  }, [communityRecipes]);

  // Real-time synchronization via BroadcastChannel across browser tabs / windows
  useEffect(() => {
    if (typeof window === 'undefined' || !('BroadcastChannel' in window)) return;

    const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
    channel.onmessage = (event) => {
      const data = event.data;
      if (data?.type === 'NEW_COMMUNITY_RECIPE' && data.recipe) {
        setCommunityRecipes((prev) => {
          if (prev.some((r) => r.id === data.recipe.id)) return prev;
          return [data.recipe, ...prev];
        });
        sendNotification(
          'Nueva receta andina compartida',
          `"${data.recipe.title}" por ${data.recipe.authorName || 'la comunidad'}.`,
          'community'
        );
      }
    };

    return () => {
      channel.close();
    };
  }, [sendNotification]);

  // Daily streak check
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (state.lastActiveDate !== today) {
      const lastDate = new Date(state.lastActiveDate);
      const currentDate = new Date(today);
      const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      setState((prev) => {
        let newStreak = prev.currentStreak;
        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
        return {
          ...prev,
          currentStreak: newStreak,
          lastActiveDate: today,
        };
      });
    }
  }, [state.lastActiveDate]);

  // Active goal definition
  const activeGoalDef = useMemo(() => {
    return ANDEAN_HEALTH_GOALS.find((g) => g.id === state.activeGoal) || ANDEAN_HEALTH_GOALS[0];
  }, [state.activeGoal]);

  // Level calculator
  const calculateLevel = (xp: number) => {
    let currentTier = LEVEL_TIERS[0];
    for (const tier of LEVEL_TIERS) {
      if (xp >= tier.minXp) {
        currentTier = tier;
      }
    }
    return { level: currentTier.level, levelTitle: currentTier.title };
  };

  // Add XP with celebration
  const addXP = useCallback((amount: number, reason?: string) => {
    setState((prev) => {
      const newXP = prev.xp + amount;
      const { level: newLevel, levelTitle: newTitle } = calculateLevel(newXP);
      const leveledUp = newLevel > prev.level;

      if (leveledUp) {
        // Fire celebratory confetti!
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#fbbf24', '#f97316', '#34d399', '#38bdf8'],
          });
        } catch {
          // ignore
        }
        sendNotification(
          '¡Subiste de Nivel Andino!',
          `Alcanzaste el rango de ${newTitle}. ¡Tu sabiduría nutricional florece!`,
          'achievement'
        );
      } else if (reason) {
        sendNotification(
          `+${amount} Puntos Andinos`,
          reason,
          'achievement'
        );
      }

      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        levelTitle: newTitle,
      };
    });
  }, [sendNotification]);

  // Check and unlock badge
  const checkAndUnlockBadge = useCallback((badgeId: string) => {
    const badgeDef = GAMIFICATION_BADGES.find((b) => b.id === badgeId);
    if (!badgeDef) return;

    setState((prev) => {
      if (prev.unlockedBadges.includes(badgeId)) return prev;

      const updatedBadges = [...prev.unlockedBadges, badgeId];
      const now = new Date().toISOString();
      const unlockedBadge: GamificationBadge = { ...badgeDef, unlockedAt: now };
      setRecentBadgeUnlocked(unlockedBadge);

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#e11d48', '#d97706', '#059669', '#2563eb'],
        });
      } catch {
        // ignore
      }

      sendNotification(
        `¡Medalla Desbloqueada: ${badgeDef.title}!`,
        badgeDef.description,
        'achievement'
      );

      return {
        ...prev,
        unlockedBadges: updatedBadges,
        xp: prev.xp + badgeDef.xpReward,
      };
    });
  }, [sendNotification]);

  const clearRecentBadge = useCallback(() => {
    setRecentBadgeUnlocked(null);
  }, []);

  const clearCelebration = useCallback(() => {
    setRecentCelebration(null);
  }, []);

  const triggerCelebration = useCallback((data: CelebrationData) => {
    setRecentCelebration(data);
  }, []);

  // Save recipe to user's recipe book
  const saveRecipeToBook = useCallback((recipeId: string) => {
    setState((prev) => {
      const currentSaved = prev.savedRecipeIds || [];
      if (currentSaved.includes(recipeId)) return prev;
      return {
        ...prev,
        savedRecipeIds: [...currentSaved, recipeId],
      };
    });
    sendNotification(
      '📖 Receta Guardada en tu Recetario',
      'Has añadido una nueva preparación ancestral a tu colección personal.',
      'achievement'
    );
  }, [sendNotification]);

  // Atomic CLEAR_NODE_SUCCESS handler & reducer
  const handleClearNodeSuccess = useCallback((payload: ClearNodeSuccessPayload) => {
    const {
      sectorId,
      superfoodId,
      rewardedRecipeId,
      xpAmount = 150,
      pantryGrams = 200,
    } = payload;

    const safeSectorId = sectorId?.trim();
    const safeSuperfoodId = superfoodId?.trim();
    if (!safeSectorId || !safeSuperfoodId) return;

    let unlockedBadgeToCelebrate: GamificationBadge | null = null;

    setState((prev) => {
      // 1. Cleared nodes
      const currentCleared = prev.clearedNodeIds || [];
      const isAlreadyCleared = currentCleared.includes(safeSectorId);

      const nextCleared = isAlreadyCleared
        ? currentCleared
        : [...currentCleared, safeSectorId];

      // 2. Unlocked ingredients
      const currentUnlocked = prev.unlockedIngredients || [];
      const nextUnlocked = currentUnlocked.includes(safeSuperfoodId)
        ? currentUnlocked
        : [...currentUnlocked, safeSuperfoodId];

      // 3. Saved recipes (append only if not already saved)
      const currentSavedRecipes = prev.savedRecipeIds || [];
      const nextSavedRecipes =
        rewardedRecipeId && !currentSavedRecipes.includes(rewardedRecipeId)
          ? [...currentSavedRecipes, rewardedRecipeId]
          : currentSavedRecipes;

      // If already cleared, do not award runaway XP or duplicate pantry stock
      if (isAlreadyCleared) {
        return {
          ...prev,
          clearedNodeIds: nextCleared,
          unlockedIngredients: nextUnlocked,
          savedRecipeIds: nextSavedRecipes,
        };
      }

      // 4. Pantry stock
      const currentStock = prev.pantryStock[safeSuperfoodId] || 0;
      const nextPantryStock = {
        ...prev.pantryStock,
        [safeSuperfoodId]: currentStock + pantryGrams,
      };

      // 5. XP and Level
      const newXP = prev.xp + xpAmount;
      const { level: newLevel, levelTitle: newTitle } = calculateLevel(newXP);

      // 6. Declarative Superfood Badge evaluation
      let nextBadges = prev.unlockedBadges || [];
      const badgeId = SUPERFOOD_BADGE_MAP[safeSuperfoodId];
      if (badgeId && !nextBadges.includes(badgeId)) {
        nextBadges = [...nextBadges, badgeId];
        const badgeDef = GAMIFICATION_BADGES.find((b) => b.id === badgeId);
        if (badgeDef) {
          unlockedBadgeToCelebrate = { ...badgeDef, unlockedAt: new Date().toISOString() };
        }
      }

      return {
        ...prev,
        clearedNodeIds: nextCleared,
        unlockedIngredients: nextUnlocked,
        savedRecipeIds: nextSavedRecipes,
        pantryStock: nextPantryStock,
        xp: newXP,
        level: newLevel,
        levelTitle: newTitle,
        unlockedBadges: nextBadges,
      };
    });

    if (unlockedBadgeToCelebrate) {
      setRecentBadgeUnlocked(unlockedBadgeToCelebrate);
    }

    recordQuestAction('explore');
    recordQuestAction('trivia');

    const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === safeSuperfoodId);
    const ingName = ing ? ing.name.split('/')[0].trim() : safeSuperfoodId;

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#f59e0b', '#f43f5e', '#38bdf8'],
      });
    } catch {
      // safe fallback
    }

    sendNotification(
      '¡Nodo Conquistado!',
      `Descubriste la sabiduría de ${ingName}. +${xpAmount} XP y +${pantryGrams}g añadidos a tu alacena.`,
      'achievement'
    );
  }, [calculateLevel, sendNotification]);

  const dispatch = useCallback((action: NutritionGameAction) => {
    switch (action.type) {
      case 'CLEAR_NODE_SUCCESS':
        handleClearNodeSuccess(action.payload);
        break;
      default:
        break;
    }
  }, [handleClearNodeSuccess]);

  // Unlock ingredient
  const unlockIngredient = useCallback((ingredientId: string) => {
    const ingredient = BOLIVIAN_SUPERFOODS.find((i) => i.id === ingredientId);
    if (!ingredient) return;

    const isAlreadyUnlocked = state.unlockedIngredients.includes(ingredientId);

    setState((prev) => {
      if (prev.unlockedIngredients.includes(ingredientId)) return prev;

      sendNotification(
        'Nuevo Superalimento Descubierto',
        `Añadiste ${ingredient.name} a tu Alacena Virtual.`,
        'achievement'
      );

      if (ingredient.badgeToUnlock) {
        checkAndUnlockBadge(ingredient.badgeToUnlock);
      }

      return {
        ...prev,
        unlockedIngredients: [...prev.unlockedIngredients, ingredientId],
        pantryStock: {
          ...prev.pantryStock,
          [ingredientId]: prev.pantryStock[ingredientId] || 300,
        },
      };
    });

    if (!isAlreadyUnlocked) {
      // Award points or badge
    }

    const goalAnalysis = ingredient.goalAnalyses[state.activeGoal] || Object.values(ingredient.goalAnalyses)[0];

    setRecentCelebration({
      id: `ing_${ingredientId}_${Date.now()}`,
      type: 'ingredient_unlocked',
      title: '¡Superalimento Desbloqueado!',
      subtitle: ingredient.name,
      xpReward: 150,
      emoji: ingredient.imageEmoji || '🌱',
      iconName: 'Sparkles',
      categoryLabel: ingredient.regionBolivia,
      detailHighlight: goalAnalysis?.headline || `${ingredient.macros.protein}g proteína • ${ingredient.micros.ironMg}mg hierro`,
      biologicalPraise: `¡Has integrado ${ingredient.name} a tu alacena! Mira su ficha para conocer qué aporta.`,
      culturalNote: `Especie cultivada tradicionalmente en ${ingredient.regionBolivia} (${ingredient.altitudeRange}).`,
      actionTab: 'pantry',
      actionLabel: 'Ver en Alacena',
    });
  }, [state.activeGoal, state.unlockedIngredients, sendNotification, checkAndUnlockBadge]);

  const modifyPantryStock = useCallback((ingredientId: string, deltaGrams: number) => {
    setState((prev) => {
      const current = prev.pantryStock[ingredientId] || 0;
      const next = Math.max(0, current + deltaGrams);
      return {
        ...prev,
        pantryStock: {
          ...prev.pantryStock,
          [ingredientId]: next,
        },
      };
    });
  }, []);

  const batchDeductPantryStock = useCallback(
    (items: { ingredientId: string; amountGrams: number }[]) => {
      if (!items || items.length === 0) return;

      setState((prev) => {
        // Atomic deduction: compute deductions against a single clone of pantryStock
        const nextPantryStock = { ...prev.pantryStock };

        for (const item of items) {
          if (!item.ingredientId || item.amountGrams <= 0) continue;
          const current = nextPantryStock[item.ingredientId] || 0;
          // Clamping values at a minimum of 0 grams
          nextPantryStock[item.ingredientId] = Math.max(0, current - item.amountGrams);
        }

        return {
          ...prev,
          pantryStock: nextPantryStock,
        };
      });
    },
    []
  );

  const setPantryStock = useCallback((ingredientId: string, grams: number) => {
    setState((prev) => ({
      ...prev,
      pantryStock: {
        ...prev.pantryStock,
        [ingredientId]: Math.max(0, Math.round(grams)),
      },
    }));
  }, []);

  const clearPantryStock = useCallback((ingredientId: string) => {
    setState((prev) => ({
      ...prev,
      pantryStock: {
        ...prev.pantryStock,
        [ingredientId]: 0,
      },
    }));
  }, []);

  const setActiveGoal = useCallback((goal: AndeanHealthGoal) => {
    setState((prev) => ({ ...prev, activeGoal: goal }));
    const goalName = ANDEAN_HEALTH_GOALS.find((g) => g.id === goal)?.title || goal;
    sendNotification(
      'Meta Andina Actualizada',
      `Tu alacena y recetas ahora priorizan: ${goalName}.`,
      'reminder'
    );
  }, [sendNotification]);

  const updatePlayerProfile = useCallback((name: string, city: string, altitudeMeters: number, avatarId?: string) => {
    setState((prev) => ({
      ...prev,
      playerName: name.trim() || prev.playerName,
      playerCity: city.trim() || prev.playerCity,
      playerAltitudeMeters: Number(altitudeMeters) || prev.playerAltitudeMeters,
      avatarId: avatarId || prev.avatarId || 'inti_sun',
    }));
  }, []);

  const setPlayerAvatar = useCallback((avatarId: string) => {
    setState((prev) => ({
      ...prev,
      avatarId,
    }));
    sendNotification(
      'Avatar Andino Actualizado',
      'Tu iconografía sagrada ha sido personalizada en tu perfil y la comunidad.',
      'achievement'
    );
  }, [sendNotification]);

  // Offline Superfoods Management
  const offlineSuperfoodIds = useMemo(() => {
    return state.offlineSuperfoodIds ?? [
      'quinua_real',
      'canahua',
      'tarwi_chocho',
      'chuno_tunta',
      'tumbo_andino',
      'maca_andina',
      'yacon_andino',
      'camu_camu',
    ];
  }, [state.offlineSuperfoodIds]);

  const isSuperfoodOffline = useCallback((ingredientId: string) => {
    return (state.offlineSuperfoodIds ?? [
      'quinua_real',
      'canahua',
      'tarwi_chocho',
      'chuno_tunta',
      'tumbo_andino',
      'maca_andina',
      'yacon_andino',
      'camu_camu',
    ]).includes(ingredientId);
  }, [state.offlineSuperfoodIds]);

  const toggleOfflineSuperfood = useCallback((ingredientId: string) => {
    const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === ingredientId);
    const ingName = ing ? ing.name.split('/')[0].trim() : 'Superalimento';

    let wasSaved = false;
    setState((prev) => {
      const current = prev.offlineSuperfoodIds ?? [
        'quinua_real',
        'canahua',
        'tarwi_chocho',
        'chuno_tunta',
        'tumbo_andino',
        'maca_andina',
        'yacon_andino',
        'camu_camu',
      ];
      wasSaved = current.includes(ingredientId);
      const next = wasSaved
        ? current.filter((id) => id !== ingredientId)
        : [...current, ingredientId];

      return {
        ...prev,
        offlineSuperfoodIds: next,
      };
    });

    if (!wasSaved) {
      sendNotification(
        '💾 Guardado para Offline',
        `${ingName} ya está disponible en tu biblioteca local sin necesidad de internet.`,
        'achievement'
      );
    } else {
      sendNotification(
        'Desmarcado de Offline',
        `${ingName} ha sido retirado de la memoria local.`,
        'reminder'
      );
    }
  }, [sendNotification]);

  const markAllSuperfoodsOffline = useCallback(() => {
    const allIds = BOLIVIAN_SUPERFOODS.map((s) => s.id);
    setState((prev) => ({
      ...prev,
      offlineSuperfoodIds: allIds,
    }));
    sendNotification(
      '🌟 Biblioteca 100% Offline',
      'Los 20 superalimentos andinos están guardados para acceso sin conexión con sus fichas completas.',
      'achievement'
    );
  }, [sendNotification]);

  const clearAllOfflineSuperfoods = useCallback(() => {
    setState((prev) => ({
      ...prev,
      offlineSuperfoodIds: [],
    }));
    sendNotification(
      'Caché Offline Vaciada',
      'Se han desmarcado todos los superalimentos de la memoria local.',
      'reminder'
    );
  }, [sendNotification]);

  const completeChallenge = useCallback((challengeId: string) => {
    const ch = DAILY_CHALLENGES.find((c) => c.id === challengeId);
    if (!ch) return;

    const isAlreadyCompleted = state.completedChallengeIds.includes(challengeId);

    setState((prev) => {
      if (prev.completedChallengeIds.includes(challengeId)) return prev;
      return {
        ...prev,
        completedChallengeIds: [...prev.completedChallengeIds, challengeId],
      };
    });

    if (!isAlreadyCompleted) {
      addXP(ch.xpReward, `Completaste: ${ch.title}`);
    }

    setRecentCelebration({
      id: `chal_${challengeId}_${Date.now()}`,
      type: 'challenge_completed',
      title: '¡Reto Diario Superado!',
      subtitle: ch.title,
      xpReward: ch.xpReward,
      emoji: '🎯',
      iconName: 'Target',
      categoryLabel: 'Desafío Nutricional Diario',
      detailHighlight: ch.requirementsSummary,
      biologicalPraise: `¡Excelente constancia! Cumpliste el objetivo nutricional de hoy.`,
      culturalNote: ch.description,
      actionTab: 'challenges',
      actionLabel: 'Ver Desafíos',
    });
  }, [state.completedChallengeIds, addXP]);

  const recordTriviaAnswer = useCallback(
    (questionId: string, correct: boolean, xpReward: number, reason: string): number => {
      const outcome = evaluateTriviaAnswer(state.triviaAnswers?.[questionId], correct, getTodayKey());
      setState((prev) => ({
        ...prev,
        triviaAnswers: { ...prev.triviaAnswers, [questionId]: outcome.record },
      }));
      if (outcome.countsForQuest) recordQuestAction('trivia');
      if (!outcome.earnsXP) return 0;
      addXP(xpReward, reason);
      return xpReward;
    },
    [state.triviaAnswers, addXP]
  );

  // Record cooked meal to history
  const recordCookedMeal = useCallback((recipe: AndeanRecipe, notes?: string): MealHistoryLog => {
    // Calculate total nutrition
    let totalCalories = 0;
    let proteinTotal = 0;
    let carbsTotal = 0;
    let fatsTotal = 0;
    let fiberTotal = 0;
    let ironTotal = 0;
    let vitaminCTotal = 0;

    recipe.requiredIngredients.forEach((req) => {
      const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === req.ingredientId);
      if (ing) {
        const factor = req.amountGrams / 100;
        totalCalories += ing.macros.calories * factor;
        proteinTotal += ing.macros.protein * factor;
        carbsTotal += ing.macros.carbohydrates * factor;
        fatsTotal += ing.macros.fats * factor;
        fiberTotal += ing.macros.fiber * factor;
        ironTotal += ing.micros.ironMg * factor;
        vitaminCTotal += ing.micros.vitaminCMg * factor;
      }
    });

    // Altitude efficiency: synergy of iron + vitamin C + protein in altitude
    const ironScore = Math.min(100, (ironTotal / 12) * 50);
    const vitCScore = Math.min(100, (vitaminCTotal / 50) * 50);
    const altitudeEfficiencyScore = Math.round(Math.min(100, (ironScore + vitCScore) * 1.1));

    const log: MealHistoryLog = {
      id: `meal_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
      recipeId: recipe.id,
      recipeTitle: recipe.title,
      totalCalories: Math.round(totalCalories),
      proteinTotal: Number(proteinTotal.toFixed(1)),
      carbsTotal: Number(carbsTotal.toFixed(1)),
      fatsTotal: Number(fatsTotal.toFixed(1)),
      fiberTotal: Number(fiberTotal.toFixed(1)),
      ironTotal: Number(ironTotal.toFixed(1)),
      vitaminCTotal: Number(vitaminCTotal.toFixed(1)),
      altitudeEfficiencyScore,
      healthGoalsAchieved: recipe.healthGoalsTargeted,
      notes,
    };

    setState((prev) => {
      const newHistory = [log, ...prev.mealHistory];
      return {
        ...prev,
        mealHistory: newHistory,
      };
    });

    addXP(120, `Cocina interactiva: ${recipe.title}`);

    // Check superfood badges
    if (recipe.id === 'pesque_quinua_tarwi') {
      checkAndUnlockBadge('guardian_quinua');
      checkAndUnlockBadge('protector_tarwi');
    }
    if (recipe.id === 'sopa_mani_canahua') checkAndUnlockBadge('maestro_canahua');
    if (recipe.id === 'chairo_paceno_chuno') checkAndUnlockBadge('alquimista_chuno');
    if (recipe.id === 'bowl_despertar_altiplano') {
      checkAndUnlockBadge('guardian_yacon');
      checkAndUnlockBadge('maestro_omega3');
    }
    if (recipe.id === 'elixir_maca_amaranto') {
      checkAndUnlockBadge('alquimista_maca');
      checkAndUnlockBadge('maestro_amaranto');
      checkAndUnlockBadge('maestro_omega3');
    }

    // Also check any ingredient-specific badges for ingredients in this recipe
    recipe.requiredIngredients.forEach((req) => {
      const ing = BOLIVIAN_SUPERFOODS.find((i) => i.id === req.ingredientId);
      if (ing?.badgeToUnlock) {
        checkAndUnlockBadge(ing.badgeToUnlock);
      }
    });

    if (altitudeEfficiencyScore >= 90) {
      checkAndUnlockBadge('conquistador_illimani');
    }

    return log;
  }, [addXP, checkAndUnlockBadge]);

  // Real-time recipe publishing to community
  const publishCommunityRecipe = useCallback((
    recipeData: Omit<AndeanRecipe, 'id' | 'isCommunityCreated' | 'publishedAt' | 'likesCount'>
  ): AndeanRecipe => {
    const newRecipe: AndeanRecipe = {
      ...recipeData,
      id: `comm_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      isCommunityCreated: true,
      authorName: state.playerName,
      authorRegion: `${state.playerCity} (${state.playerAltitudeMeters}m)`,
      authorAvatarId: state.avatarId || 'inti_sun',
      likesCount: 1,
      publishedAt: new Date().toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' }),
    };

    setCommunityRecipes((prev) => [newRecipe, ...prev]);

    // Broadcast across other browser tabs/windows
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        channel.postMessage({ type: 'NEW_COMMUNITY_RECIPE', recipe: newRecipe });
        channel.close();
      } catch {
        // fallback
      }
    }

    checkAndUnlockBadge('chef_comunitario');
    addXP(150, `Publicaste tu receta "${newRecipe.title}"`);

    return newRecipe;
  }, [state.playerName, state.playerCity, state.playerAltitudeMeters, checkAndUnlockBadge, addXP]);

  const likeCommunityRecipe = useCallback((recipeId: string) => {
    setCommunityRecipes((prev) =>
      prev.map((r) => (r.id === recipeId ? { ...r, likesCount: (r.likesCount || 0) + 1 } : r))
    );
  }, []);

  // Export / Import recipe codes (safe modern base64 json)
  const exportRecipeCode = useCallback((recipe: AndeanRecipe): string => {
    try {
      const payload = {
        title: recipe.title,
        nativeTitle: recipe.nativeTitle,
        departmentOrigin: recipe.departmentOrigin,
        description: recipe.description,
        difficulty: recipe.difficulty,
        prepTimeMinutes: recipe.prepTimeMinutes,
        servings: recipe.servings,
        healthGoalsTargeted: recipe.healthGoalsTargeted,
        requiredIngredients: recipe.requiredIngredients,
        steps: recipe.steps,
        culturalHistory: recipe.culturalHistory,
        geneticBenefitsSummary: recipe.geneticBenefitsSummary,
        authorName: recipe.authorName || state.playerName,
      };
      return safeUtf8ToBase64(JSON.stringify(payload));
    } catch {
      return '';
    }
  }, [state.playerName]);

  const importRecipeByCode = useCallback((codeString: string) => {
    try {
      const decoded = safeBase64ToUtf8(codeString.trim());
      if (!decoded) {
        return { success: false, message: 'El código de receta no es válido o está incompleto.' };
      }
      const parsed = JSON.parse(decoded);
      if (!parsed.title || !Array.isArray(parsed.requiredIngredients)) {
        return { success: false, message: 'El código de receta no es válido o está incompleto.' };
      }

      const importedRecipe: AndeanRecipe = {
        id: `import_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        title: parsed.title,
        nativeTitle: parsed.nativeTitle || '',
        departmentOrigin: parsed.departmentOrigin || 'Bolivia',
        description: parsed.description || 'Receta importada de la comunidad andina.',
        difficulty: parsed.difficulty || 'Fácil',
        prepTimeMinutes: parsed.prepTimeMinutes || 20,
        servings: parsed.servings || 2,
        healthGoalsTargeted: parsed.healthGoalsTargeted || ['oxigenacion_altura'],
        requiredIngredients: parsed.requiredIngredients,
        steps: parsed.steps || [],
        culturalHistory: parsed.culturalHistory || '',
        geneticBenefitsSummary: parsed.geneticBenefitsSummary || '',
        isCommunityCreated: true,
        authorName: parsed.authorName || 'Comunidad Andina',
        likesCount: 1,
        publishedAt: 'Recién importada',
      };

      setCommunityRecipes((prev) => [importedRecipe, ...prev]);
      addXP(50, `Importaste la receta "${importedRecipe.title}"`);

      return {
        success: true,
        message: `¡Receta "${importedRecipe.title}" importada con éxito!`,
        recipe: importedRecipe,
      };
    } catch {
      return {
        success: false,
        message: 'No se pudo decodificar la receta. Verifica que el código esté completo.',
      };
    }
  }, [addXP]);

  const setNotificationReminderHour = useCallback((hour: number) => {
    setState((prev) => ({ ...prev, notificationReminderHour: hour }));
  }, []);

  // Guard refs to prevent duplicate triggers across state updates and intervals
  const dailyReminderSentTodayRef = useRef<string | null>(null);
  const isTriggeringDailyReminderRef = useRef(false);

  const triggerDailyNutritionGoalReminder = useCallback(async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastSentDate = localStorage.getItem('nutriandina_last_daily_goal_reminder');

    // Strict guard: if already sent today (in localStorage or memory ref) or execution in progress, abort immediately
    if (
      dailyReminderSentTodayRef.current === todayStr ||
      lastSentDate === todayStr ||
      isTriggeringDailyReminderRef.current
    ) {
      return;
    }

    isTriggeringDailyReminderRef.current = true;
    dailyReminderSentTodayRef.current = todayStr;

    // Immediately record lock synchronously in localStorage before any async work or state updates
    try {
      localStorage.setItem('nutriandina_last_daily_goal_reminder', todayStr);
      localStorage.setItem('nutriandina_last_reminder_time', new Date().toISOString());
    } catch {
      // ignore
    }

    try {
      // 1. Dispatch native push notification through registered Service Worker
      const { content } = await sendDailyGoalPushReminder(
        state.activeGoal,
        state.playerName,
        state.playerAltitudeMeters
      );

      // 2. Also record in in-app notification toasts
      sendNotification(content.title, content.body, 'reminder', {
        tag: content.tag,
        data: { url: content.targetPath, goal: state.activeGoal },
      });

      addXP(15, 'Recordatorio Diario de Meta Nutricional');
    } catch (err) {
      console.warn('[NutriAndina] Daily goal reminder dispatch error:', err);
    } finally {
      isTriggeringDailyReminderRef.current = false;
    }
  }, [state.activeGoal, state.playerName, state.playerAltitudeMeters, sendNotification, addXP]);

  const triggerAltitudeHydrationReminder = useCallback(async () => {
    // 1. Dispatch push notification via Service Worker
    await sendAltitudeHydrationPushAlert(state.playerAltitudeMeters);

    // 2. Also register in-app notification
    sendNotification(
      `💧 Hidratación en Altura (${state.playerAltitudeMeters}m)`,
      `A ${state.playerAltitudeMeters}m de altitud, el aire frío y seco incrementa la deshidratación respiratoria. ¡Bebe agua fresca o una infusión caliente de Muña!`,
      'reminder',
      { tag: 'nutriandina-hydration' }
    );
  }, [sendNotification, state.playerAltitudeMeters]);

  // Keep callback reference stable for interval scheduler
  const triggerDailyReminderRef = useRef(triggerDailyNutritionGoalReminder);
  triggerDailyReminderRef.current = triggerDailyNutritionGoalReminder;

  // Automated background scheduler: checks periodically if the user's scheduled daily goal reminder is due
  useEffect(() => {
    if (!state.notificationsEnabled) return;

    const checkDailyReminder = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const todayStr = now.toISOString().split('T')[0];
      const lastSentDate = localStorage.getItem('nutriandina_last_daily_goal_reminder');

      // If scheduled hour has arrived and today's goal reminder hasn't been sent yet
      if (
        currentHour >= (state.notificationReminderHour || 13) &&
        lastSentDate !== todayStr &&
        dailyReminderSentTodayRef.current !== todayStr &&
        !isTriggeringDailyReminderRef.current
      ) {
        triggerDailyReminderRef.current();
      }
    };

    checkDailyReminder();
    const interval = setInterval(checkDailyReminder, 60000);
    return () => clearInterval(interval);
  }, [state.notificationsEnabled, state.notificationReminderHour]);

  const toggleNotifications = useCallback(async (enabled: boolean): Promise<boolean> => {
    if (enabled) {
      const granted = await requestPermission();
      setState((prev) => ({ ...prev, notificationsEnabled: granted }));
      if (granted) {
        sendNotification(
          '¡Recordatorios Activados!',
          'El Service Worker PWA te enviará alertas diarias según tus metas nutricionales andinas.',
          'reminder'
        );
      }
      return granted;
    } else {
      setState((prev) => ({ ...prev, notificationsEnabled: false }));
      return false;
    }
  }, [requestPermission, sendNotification]);

  const markSectorExplored = useCallback((sectorId: string, xpReward: number = 120) => {
    setState((prev) => {
      const currentExplored = prev.exploredSectorIds || [];
      if (currentExplored.includes(sectorId)) return prev;
      return {
        ...prev,
        exploredSectorIds: [...currentExplored, sectorId],
      };
    });
    addXP(xpReward, '¡Sector Andino Conquistado!');
    sendNotification(
      '¡Sector Andino Conquistado!',
      `Has completado la expedición de este sector. Ganaste +${xpReward} XP.`,
      'achievement'
    );
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#e11d48', '#10b981', '#06b6d4'],
      });
    } catch {
      // safe fallback if confetti fails
    }
  }, [addXP, sendNotification]);

  const markProductDiscovered = useCallback((productId: string, pantryGrams: number = 200, xpReward: number = 50) => {
    setState((prev) => {
      const currentDiscovered = prev.discoveredProductIds || [];
      const isAlreadyDiscovered = currentDiscovered.includes(productId);
      const nextDiscovered = isAlreadyDiscovered ? currentDiscovered : [...currentDiscovered, productId];
      const currentStock = prev.pantryStock[productId] || 0;
      return {
        ...prev,
        discoveredProductIds: nextDiscovered,
        pantryStock: {
          ...prev.pantryStock,
          [productId]: currentStock + pantryGrams,
        },
      };
    });
    addXP(xpReward, 'Superalimento Andino Explorado');
    sendNotification(
      'Superalimento Explorado',
      `Recolectaste +${pantryGrams}g para tu alacena y ganaste +${xpReward} XP.`,
      'achievement'
    );
  }, [addXP, sendNotification]);

  const setCurrentSectorId = useCallback((sectorId: string) => {
    setState((prev) => ({
      ...prev,
      currentSectorId: sectorId,
    }));
  }, []);

  const resetToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(COMMUNITY_RECIPES_KEY);
    setState(DEFAULT_STATE);
    setIsOnboardingOpen(true);
  }, []);

  // Combined recipes: default + user community
  const allRecipes = useMemo(() => {
    return [...BOLIVIAN_INTERACTIVE_RECIPES, ...communityRecipes];
  }, [communityRecipes]);

  // Dynamic Leaderboard: includes our player + initial community players sorted by points
  const leaderboard = useMemo(() => {
    const currentAsPlayer: LeaderboardPlayer = {
      id: 'current_user_player',
      name: state.playerName,
      avatarSeed: state.playerName,
      avatarId: state.avatarId || 'inti_sun',
      city: state.playerCity,
      department: state.playerCity,
      altitudeMeters: state.playerAltitudeMeters,
      level: state.level,
      title: state.levelTitle,
      points: state.xp,
      badgesCount: state.unlockedBadges.length,
      favoriteSuperfood: 'Quinua Real de Uyuni',
      isCurrentUser: true,
    };

    const combined = [...INITIAL_COMMUNITY_PLAYERS, currentAsPlayer];
    return combined.sort((a, b) => b.points - a.points);
  }, [state.playerName, state.playerCity, state.playerAltitudeMeters, state.avatarId, state.level, state.levelTitle, state.xp, state.unlockedBadges.length]);

  return (
    <NutritionGameContext.Provider
      value={{
        state,
        activeGoalDef,
        allIngredients: BOLIVIAN_SUPERFOODS,
        allRecipes,
        allBadges: GAMIFICATION_BADGES,
        leaderboard,
        recentBadgeUnlocked,
        clearRecentBadge,
        recentCelebration,
        clearCelebration,
        triggerCelebration,
        clearedNodes: state.clearedNodeIds || [],
        clearNodeSuccess: handleClearNodeSuccess,
        dispatch,
        setActiveGoal,
        updatePlayerProfile,
        setPlayerAvatar,
        addXP,
        unlockIngredient,
        modifyPantryStock,
        batchDeductPantryStock,
        setPantryStock,
        clearPantryStock,
        checkAndUnlockBadge,
        saveRecipeToBook,
        completeChallenge,
        recordTriviaAnswer,
        recordCookedMeal,
        publishCommunityRecipe,
        likeCommunityRecipe,
        importRecipeByCode,
        exportRecipeCode,
        triggerAltitudeHydrationReminder,
        triggerDailyNutritionGoalReminder,
        setNotificationReminderHour,
        isServiceWorkerActive,
        isPushSupported,
        notificationPermission,
        sendNotification,
        inAppNotifications,
        clearNotification,
        toggleNotifications,
        resetToDefault,
        isOnboardingOpen,
        setIsOnboardingOpen,
        completeOnboarding,
        isChasquiQuestsOpen,
        setIsChasquiQuestsOpen,
        currentSectorId: state.currentSectorId || 'sector_uyuni_salina',
        setCurrentSectorId,
        markSectorExplored,
        markProductDiscovered,
        offlineSuperfoodIds,
        toggleOfflineSuperfood,
        isSuperfoodOffline,
        markAllSuperfoodsOffline,
        clearAllOfflineSuperfoods,
        themeSetting,
        resolvedTheme,
        themeStatus,
        setThemeSetting,
        toggleThemePreview,
      }}
    >
      {children}
    </NutritionGameContext.Provider>
  );
};

export function useNutritionGame() {
  const context = useContext(NutritionGameContext);
  if (!context) {
    throw new Error('useNutritionGame must be used within a NutritionGameProvider');
  }
  return context;
}
