/**
 * Daily Quests & Retention Manager for NutriAndina Bolivia
 * Tracks the 3 daily micro-milestones, streaks, completion and XP claiming.
 */

export interface DailyQuest {
  id: 'quest_explore_sector' | 'quest_cook_dish' | 'quest_altitude_trivia';
  title: string;
  description: string;
  category: 'exploration' | 'kitchen' | 'trivia';
  current: number;
  target: number;
  completed: boolean;
  claimed: boolean;
  xpReward: number;
  actionTab: 'exploration' | 'kitchen' | 'challenges';
  actionLabel: string;
  iconType: 'compass' | 'utensils' | 'sparkles';
}

const STORAGE_PREFIX = 'nutriandina_daily_quests_';
const BONUS_CLAIMED_KEY = 'nutriandina_daily_all_bonus_';
const EVENT_NAME = 'nutriandina_daily_quests_updated';

export const getTodayKey = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const DEFAULT_DAILY_QUESTS: DailyQuest[] = [
  {
    id: 'quest_explore_sector',
    title: 'Visita 1 nuevo sector ecológico',
    description: 'Explora un piso altitudinal en el mapa andino y descubre su riqueza botánica.',
    category: 'exploration',
    current: 0,
    target: 1,
    completed: false,
    claimed: false,
    xpReward: 120,
    actionTab: 'exploration',
    actionLabel: 'Ir al Mapa',
    iconType: 'compass',
  },
  {
    id: 'quest_cook_dish',
    title: 'Simula 1 plato en la cocina',
    description: 'Prepara un plato tradicional andino aprovechando la sinergia de nutrientes.',
    category: 'kitchen',
    current: 0,
    target: 1,
    completed: false,
    claimed: false,
    xpReward: 150,
    actionTab: 'kitchen',
    actionLabel: 'Ir a la Cocina',
    iconType: 'utensils',
  },
  {
    id: 'quest_altitude_trivia',
    title: 'Responde 1 trivia de altitud',
    description: 'Demuestra tu sabiduría andina respondiendo un desafío o trivia sobre hipoxia.',
    category: 'trivia',
    current: 0,
    target: 1,
    completed: false,
    claimed: false,
    xpReward: 100,
    actionTab: 'challenges',
    actionLabel: 'Ver Trivia',
    iconType: 'sparkles',
  },
];

/**
 * Retrieves the current day's quests from localStorage or initializes them.
 */
export const getDailyQuests = (): DailyQuest[] => {
  if (typeof window === 'undefined') return DEFAULT_DAILY_QUESTS;

  const today = getTodayKey();
  const raw = localStorage.getItem(`${STORAGE_PREFIX}${today}`);
  if (!raw) {
    saveDailyQuests(DEFAULT_DAILY_QUESTS);
    return DEFAULT_DAILY_QUESTS;
  }

  try {
    const parsed = JSON.parse(raw) as DailyQuest[];
    // Ensure all 3 expected quests exist in case format changed
    return DEFAULT_DAILY_QUESTS.map((def) => {
      const found = parsed.find((p) => p.id === def.id);
      return found ? { ...def, ...found } : def;
    });
  } catch {
    saveDailyQuests(DEFAULT_DAILY_QUESTS);
    return DEFAULT_DAILY_QUESTS;
  }
};

/**
 * Saves quests to localStorage and broadcasts an update event.
 */
export const saveDailyQuests = (quests: DailyQuest[]): void => {
  if (typeof window === 'undefined') return;
  const today = getTodayKey();
  localStorage.setItem(`${STORAGE_PREFIX}${today}`, JSON.stringify(quests));
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { quests } }));
};

/**
 * Records an activity (explore, cook, or trivia) and marks the matching quest completed.
 */
export const recordQuestAction = (
  action: 'explore' | 'cook' | 'trivia'
): { updated: boolean; completedQuest?: DailyQuest | undefined } => {
  const quests = getDailyQuests();
  let updated = false;
  let newlyCompleted: DailyQuest | undefined;

  const mapping: Record<'explore' | 'cook' | 'trivia', DailyQuest['id']> = {
    explore: 'quest_explore_sector',
    cook: 'quest_cook_dish',
    trivia: 'quest_altitude_trivia',
  };

  const targetId = mapping[action];
  const nextQuests = quests.map((q) => {
    if (q.id === targetId) {
      const nextCount = Math.min(q.target, q.current + 1);
      const isNowCompleted = nextCount >= q.target;
      if (isNowCompleted && !q.completed) {
        newlyCompleted = { ...q, current: nextCount, completed: true };
      }
      updated = true;
      return {
        ...q,
        current: nextCount,
        completed: isNowCompleted,
      };
    }
    return q;
  });

  if (updated) {
    saveDailyQuests(nextQuests);
  }

  return { updated, completedQuest: newlyCompleted };
};

/**
 * Claims the XP for a specific completed quest.
 */
export const claimQuestReward = (questId: string): DailyQuest | null => {
  const quests = getDailyQuests();
  let claimedQuest: DailyQuest | null = null;

  const nextQuests = quests.map((q) => {
    if (q.id === questId && q.completed && !q.claimed) {
      claimedQuest = { ...q, claimed: true };
      return claimedQuest;
    }
    return q;
  });

  if (claimedQuest) {
    saveDailyQuests(nextQuests);
  }

  return claimedQuest;
};

/**
 * Checks if the bonus for all 3 quests completed has been claimed today.
 */
export const hasClaimedAllBonus = (): boolean => {
  if (typeof window === 'undefined') return false;
  const today = getTodayKey();
  return localStorage.getItem(`${BONUS_CLAIMED_KEY}${today}`) === 'true';
};

/**
 * Marks the grand bonus for all 3 completed as claimed.
 */
export const markAllBonusClaimed = (): void => {
  if (typeof window === 'undefined') return;
  const today = getTodayKey();
  localStorage.setItem(`${BONUS_CLAIMED_KEY}${today}`, 'true');
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
};

export const DAILY_QUESTS_EVENT = EVENT_NAME;
