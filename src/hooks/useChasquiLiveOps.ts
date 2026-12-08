/**
 * Dynamic Daily LiveOps Engine & Altitudinal Stamina Hook
 * NutriAndina Bolivia
 *
 * Implements:
 * 1. 24-Hour Daily Chasqui Missions (gather_superfood, solve_trivia, synthesize_recipe)
 * 2. Streak multiplier mechanic (1.0x to 2.5x max) with rewarded-ad recovery
 * 3. Altitudinal Stamina & Hypoxia Energy Loop (passive regen, remedies, Ancestral Drink ad)
 * 4. Cross-component event dispatching for seamless game loop integration
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  DailyChasquiMission,
  ChasquiRegion,
  ChasquiRequirementType,
  ChasquiLiveOpsState,
  AltitudeStaminaState,
} from '../types/chasquiLiveOps';
import { useRewardedAd } from './useRewardedAd';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'nutriandina_chasqui_liveops_v2';
export const LIVEOPS_EVENT_NAME = 'nutriandina_liveops_event';

// Global event dispatcher for components to report progress
export function dispatchLiveOpsAction(detail: {
  requirementType: ChasquiRequirementType;
  region?: ChasquiRegion;
  amount?: number;
  metadata?: Record<string, unknown>;
}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(LIVEOPS_EVENT_NAME, {
      detail: {
        amount: 1,
        ...detail,
      },
    })
  );
}

// Format local date YYYY-MM-DD
export function getChasquiDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Calculate streak multiplier: 1.0x to 2.5x
export function calculateStreakMultiplier(days: number): number {
  if (days <= 1) return 1.0;
  if (days === 2) return 1.2;
  if (days === 3) return 1.5;
  if (days === 4) return 1.8;
  if (days === 5) return 2.0;
  if (days >= 6) return Math.min(2.5, Number((2.0 + (days - 5) * 0.1).toFixed(1)));
  return 1.0;
}

// Generate contextual 24-hour daily missions grounded in Andean ethnobotany
function generateDailyMissions(dateKey: string): DailyChasquiMission[] {
  // Deterministic seed based on date string
  const seed = dateKey
    .split('-')
    .reduce((acc, part, idx) => acc + parseInt(part, 10) * (idx + 1) * 31, 0);

  const missionTemplates: Array<{
    title: string;
    description: string;
    targetRegion: ChasquiRegion;
    requirementType: ChasquiRequirementType;
    threshold: number;
    reward: DailyChasquiMission['reward'];
  }> = [
    // Amazonía Gather
    {
      title: 'Recolección en el Manuripi',
      description: 'Cosecha o descubre 1 superalimento silvestre de la Amazonía boliviana.',
      targetRegion: 'Amazonía',
      requirementType: 'gather_superfood',
      threshold: 1,
      reward: {
        xp: 120,
        ingredientId: 'castana_amazonica',
        ingredientName: 'Castaña Amazónica',
        ingredientEmoji: '🌰',
        grams: 150,
        rareSeed: {
          id: 'semilla_copoazu_sagrado',
          name: 'Brote de Copoazú Nativo',
          region: 'Amazonía',
          description: 'Semilla ancestral recolectada a orillas del río Madre de Dios.',
          germinationBonusXP: 250,
        },
      },
    },
    // Valles Cognitive Gatekeeper Trivia
    {
      title: 'Sabiduría de los Valles',
      description: 'Supera 1 desafío botánico en el Guardián Epistémico de los Valles o Yungas.',
      targetRegion: 'Valles',
      requirementType: 'solve_trivia',
      threshold: 1,
      reward: {
        xp: 140,
        ingredientId: 'mani_criollo',
        ingredientName: 'Maní Criollo de Mizque',
        ingredientEmoji: '🥜',
        grams: 200,
      },
    },
    // Altiplano Recipe Synthesis
    {
      title: 'Sinergia del Titikaka',
      description: 'Sintetiza 1 receta ancestral con superalimentos del Altiplano en la cocina.',
      targetRegion: 'Altiplano',
      requirementType: 'synthesize_recipe',
      threshold: 1,
      reward: {
        xp: 180,
        ingredientId: 'quinua_real',
        ingredientName: 'Quinua Real de Uyuni',
        ingredientEmoji: '🌾',
        grams: 300,
        rareSeed: {
          id: 'semilla_canahua_dorada',
          name: 'Grano Sagrado de Cañahua',
          region: 'Altiplano',
          description: 'Grano de altura resistente a heladas de los salares de Lípez.',
          germinationBonusXP: 300,
        },
      },
    },
  ];

  return missionTemplates.map((template, idx) => ({
    id: `mission_${dateKey}_${idx}_${template.requirementType}`,
    title: template.title,
    description: template.description,
    targetRegion: template.targetRegion,
    requirementType: template.requirementType,
    progress: 0,
    threshold: template.threshold,
    completed: false,
    claimed: false,
    reward: template.reward,
  }));
}

const DEFAULT_STAMINA: AltitudeStaminaState = {
  currentStamina: 100,
  maxStamina: 100,
  lastDrainTimestamp: Date.now(),
  lastRegenTimestamp: Date.now(),
  hypoxiaMultiplier: 1.0,
  isDepleted: false,
  remediesUsedToday: 0,
  adsWatchedToday: 0,
};

function loadInitialLiveOpsState(): ChasquiLiveOpsState {
  const today = getChasquiDateKey();
  const fallback: ChasquiLiveOpsState = {
    dateKey: today,
    missions: generateDailyMissions(today),
    streakDays: 1,
    streakMultiplier: 1.0,
    isStreakAtRisk: false,
    lastActiveDate: today,
    allMissionsBonusClaimed: false,
    stamina: DEFAULT_STAMINA,
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    const parsed: ChasquiLiveOpsState = JSON.parse(raw);

    // Check if day changed
    if (parsed.dateKey !== today) {
      // Calculate streak status
      const lastDate = new Date(parsed.lastActiveDate || parsed.dateKey);
      const currentDate = new Date(today);
      const diffDays = Math.round(
        (currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      let newStreak = parsed.streakDays || 1;
      let atRisk = false;

      if (diffDays === 1) {
        // Consecutive day
        newStreak = parsed.streakDays + 1;
        atRisk = false;
      } else if (diffDays > 1) {
        // Missed yesterday: Flag streak at risk for graceful ad recovery!
        atRisk = true;
      }

      const refreshed: ChasquiLiveOpsState = {
        dateKey: today,
        missions: generateDailyMissions(today),
        streakDays: newStreak,
        streakMultiplier: calculateStreakMultiplier(newStreak),
        isStreakAtRisk: atRisk,
        lastActiveDate: parsed.lastActiveDate || today,
        allMissionsBonusClaimed: false,
        stamina: {
          ...DEFAULT_STAMINA,
          currentStamina: 100,
          isDepleted: false,
        },
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(refreshed));
      return refreshed;
    }

    // Same day: ensure valid state
    return {
      ...fallback,
      ...parsed,
      stamina: {
        ...DEFAULT_STAMINA,
        ...(parsed.stamina || {}),
      },
    };
  } catch {
    return fallback;
  }
}

export function useChasquiLiveOps() {
  const [state, setState] = useState<ChasquiLiveOpsState>(loadInitialLiveOpsState);
  const { isLoading: isAdLoading, showAd } = useRewardedAd();
  const isMountedRef = useRef(true);

  // Sync state to localStorage
  const saveState = useCallback((nextState: ChasquiLiveOpsState) => {
    setState(nextState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // ignore
    }
  }, []);

  // Passive stamina regeneration loop (restores +5 energy every 45s up to max 100)
  useEffect(() => {
    const regenInterval = setInterval(() => {
      setState((prev) => {
        if (prev.stamina.currentStamina >= prev.stamina.maxStamina) return prev;
        const newStamina = Math.min(
          prev.stamina.maxStamina,
          prev.stamina.currentStamina + 4
        );
        const updated: ChasquiLiveOpsState = {
          ...prev,
          stamina: {
            ...prev.stamina,
            currentStamina: newStamina,
            isDepleted: newStamina <= 0,
            lastRegenTimestamp: Date.now(),
          },
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    }, 45000);

    return () => clearInterval(regenInterval);
  }, []);

  // Handle stamina drain with altitude hypoxia physics
  const drainStamina = useCallback(
    (altitudeMeters: number, baseDrain = 10) => {
      setState((prev) => {
        // Hypoxia multiplier:
        // <= 1500m: 1.0x
        // 1500 - 3000m: 1.5x
        // > 3000m: 2.5x (High-altitude climb simulated hypoxia)
        let hypoxiaFactor = 1.0;
        if (altitudeMeters > 3000) {
          hypoxiaFactor = 2.5;
        } else if (altitudeMeters > 1500) {
          hypoxiaFactor = 1.5;
        }

        const effectiveDrain = Math.round(baseDrain * hypoxiaFactor);
        const nextStamina = Math.max(0, prev.stamina.currentStamina - effectiveDrain);
        const isDepleted = nextStamina <= 0;

        if (isDepleted && !prev.stamina.isDepleted) {
          retroAudio.playLockedSound();
          haptics.trigger('warning');
        }

        const updated: ChasquiLiveOpsState = {
          ...prev,
          stamina: {
            ...prev.stamina,
            currentStamina: nextStamina,
            hypoxiaMultiplier: hypoxiaFactor,
            isDepleted,
            lastDrainTimestamp: Date.now(),
          },
        };
        saveState(updated);
        return updated;
      });
    },
    [saveState]
  );

  // Consume synthesized regional remedy (e.g. Mate de Coca / Muña)
  const consumeRegionalRemedy = useCallback(
    (remedyName: string, boostAmount = 45) => {
      retroAudio.playCollectSound();
      haptics.trigger('success');

      setState((prev) => {
        const nextStamina = Math.min(
          prev.stamina.maxStamina,
          prev.stamina.currentStamina + boostAmount
        );
        const updated: ChasquiLiveOpsState = {
          ...prev,
          stamina: {
            ...prev.stamina,
            currentStamina: nextStamina,
            isDepleted: false,
            remediesUsedToday: prev.stamina.remediesUsedToday + 1,
          },
        };
        saveState(updated);
        return updated;
      });

      return {
        success: true,
        message: `¡Consumiste ${remedyName}! +${boostAmount}% de resistencia en altura recuperada.`,
      };
    },
    [saveState]
  );

  // Opt-in Rewarded Ad: "Bebida de los Ancestros" (+50% immediate stamina)
  const replenishWithAncestralDrinkAd = useCallback(async (): Promise<boolean> => {
    try {
      const adCompleted = await showAd();
      if (!adCompleted) return false;

      retroAudio.playSuccessSound();
      haptics.trigger('success');

      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
      });

      setState((prev) => {
        const nextStamina = Math.min(
          prev.stamina.maxStamina,
          prev.stamina.currentStamina + 50
        );
        const updated: ChasquiLiveOpsState = {
          ...prev,
          stamina: {
            ...prev.stamina,
            currentStamina: nextStamina,
            isDepleted: false,
            adsWatchedToday: prev.stamina.adsWatchedToday + 1,
          },
        };
        saveState(updated);
        return updated;
      });

      return true;
    } catch {
      return false;
    }
  }, [showAd, saveState]);

  // Graceful Streak Recovery via Rewarded Ad
  const recoverStreakWithAd = useCallback(async (): Promise<boolean> => {
    try {
      const adCompleted = await showAd();
      if (!adCompleted) return false;

      retroAudio.playSuccessSound();
      haptics.trigger('success');

      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
      });

      setState((prev) => {
        const restoredStreak = Math.max(2, prev.streakDays);
        const updated: ChasquiLiveOpsState = {
          ...prev,
          streakDays: restoredStreak,
          streakMultiplier: calculateStreakMultiplier(restoredStreak),
          isStreakAtRisk: false,
          lastActiveDate: getChasquiDateKey(),
        };
        saveState(updated);
        return updated;
      });

      return true;
    } catch {
      return false;
    }
  }, [showAd, saveState]);

  // Record LiveOps Progress
  const recordProgress = useCallback(
    (requirementType: ChasquiRequirementType, region?: ChasquiRegion, amount = 1) => {
      setState((prev) => {
        let changed = false;
        const updatedMissions = prev.missions.map((mission) => {
          if (mission.completed) return mission;
          if (mission.requirementType !== requirementType) return mission;

          // Region match or wild card
          if (region && mission.targetRegion && mission.targetRegion !== region) {
            // Give partial credit (e.g. 1) even if different region, or exact match
            // Exact region matching:
            return mission;
          }

          const newProgress = Math.min(mission.threshold, mission.progress + amount);
          const completed = newProgress >= mission.threshold;

          if (newProgress !== mission.progress) changed = true;
          if (completed && !mission.completed) {
            retroAudio.playSuccessSound();
            haptics.trigger('success');
          }

          return {
            ...mission,
            progress: newProgress,
            completed,
          };
        });

        if (!changed) return prev;

        const updated: ChasquiLiveOpsState = {
          ...prev,
          missions: updatedMissions,
        };
        saveState(updated);
        return updated;
      });
    },
    [saveState]
  );

  // Claim specific mission reward
  const claimMissionReward = useCallback(
    (missionId: string): DailyChasquiMission['reward'] | null => {
      const mission = state.missions.find((m) => m.id === missionId);
      if (!mission || !mission.completed || mission.claimed) return null;

      const claimedReward: DailyChasquiMission['reward'] = {
        ...mission.reward,
        xp: Math.round(mission.reward.xp * state.streakMultiplier),
      };

      setState((prev) => {
        const updatedMissions = prev.missions.map((m) =>
          m.id === missionId ? { ...m, claimed: true } : m
        );

        const updated: ChasquiLiveOpsState = {
          ...prev,
          missions: updatedMissions,
        };
        saveState(updated);
        return updated;
      });

      retroAudio.playCollectSound();
      haptics.trigger('success');

      return claimedReward;
    },
    [state.missions, state.streakMultiplier, saveState]
  );

  // Claim all-missions daily master chest
  const claimAllBonus = useCallback(() => {
    let bonusGiven = false;

    setState((prev) => {
      const allDone = prev.missions.every((m) => m.completed);
      if (!allDone || prev.allMissionsBonusClaimed) return prev;

      bonusGiven = true;
      const updated: ChasquiLiveOpsState = {
        ...prev,
        allMissionsBonusClaimed: true,
      };
      saveState(updated);
      return updated;
    });

    if (bonusGiven) {
      retroAudio.playSuccessSound();
      haptics.trigger('success');
      confetti({
        particleCount: 90,
        spread: 90,
        origin: { y: 0.5 },
      });
    }

    return bonusGiven;
  }, [saveState]);

  // Global listener for cross-component triggers
  useEffect(() => {
    isMountedRef.current = true;

    const handleGlobalLiveOps = (e: Event) => {
      const customEvent = e as CustomEvent<{
        requirementType: ChasquiRequirementType;
        region?: ChasquiRegion;
        amount?: number;
      }>;
      if (!customEvent.detail) return;
      const { requirementType, region, amount } = customEvent.detail;
      recordProgress(requirementType, region, amount || 1);
    };

    window.addEventListener(LIVEOPS_EVENT_NAME, handleGlobalLiveOps);

    return () => {
      isMountedRef.current = false;
      window.removeEventListener(LIVEOPS_EVENT_NAME, handleGlobalLiveOps);
    };
  }, [recordProgress]);

  // Total completed missions count
  const completedMissionsCount = state.missions.filter((m) => m.completed).length;
  const totalMissionsCount = state.missions.length;
  const areAllMissionsCompleted = completedMissionsCount === totalMissionsCount;

  return {
    state,
    missions: state.missions,
    streakDays: state.streakDays,
    streakMultiplier: state.streakMultiplier,
    isStreakAtRisk: state.isStreakAtRisk,
    stamina: state.stamina,
    isStaminaDepleted: state.stamina.isDepleted,
    completedMissionsCount,
    totalMissionsCount,
    areAllMissionsCompleted,
    allMissionsBonusClaimed: state.allMissionsBonusClaimed,
    isAdLoading,
    // Actions
    recordProgress,
    claimMissionReward,
    claimAllBonus,
    drainStamina,
    consumeRegionalRemedy,
    replenishWithAncestralDrinkAd,
    recoverStreakWithAd,
  };
}
