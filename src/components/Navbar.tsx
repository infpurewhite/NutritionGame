import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Bell,
  Sparkles,
  ChevronDown,
  Check,
  Target,
  Mountain,
  Activity,
  ShieldCheck,
  Zap,
  X,
  HelpCircle,
  Palette,
  Scroll,
  Layers,
  UtensilsCrossed,
  Award,
  Compass,
  Users,
  BookOpen,
  User,
  MapPin,
  Sliders,
  ChevronRight,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { getDailyQuests, DAILY_QUESTS_EVENT } from '../utils/dailyQuestsManager';
import { PWAInstallButton } from './PWAInstallButton';
import { NotificationSettingsModal } from './NotificationSettingsModal';
import { AndeanAvatarBadge } from './AndeanAvatarBadge';
import { AndeanProfileModal } from './AndeanProfileModal';
import { ThemeSwitcherModal } from './ThemeSwitcherModal';
import { SettingsModal, SettingsTab } from './SettingsModal';
import { StreakDetailsModal } from './StreakDetailsModal';
import { ANDEAN_HEALTH_GOALS, BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanHealthGoal } from '../types/nutrition';
import { LEVEL_TIERS } from '../data/challengesData';
import { haptics } from '../utils/haptics';
import { openAncestralTipModal } from '../utils/ancestralTipEvents';

export type ActiveTab =
  | 'exploration'
  | 'pantry'
  | 'map'
  | 'kitchen'
  | 'challenges'
  | 'community'
  | 'guides'
  | 'library'
  | 'settings';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const {
    state,
    activeGoalDef,
    setActiveGoal,
    setIsOnboardingOpen,
    themeSetting,
    resolvedTheme,
    themeStatus,
    offlineSuperfoodIds,
    setIsChasquiQuestsOpen,
  } = useNutritionGame();
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showMobileGoalModal, setShowMobileGoalModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [settingsInitialTab, setSettingsInitialTab] = useState<SettingsTab>('profile');
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const userProfileDropdownRef = useRef<HTMLDivElement>(null);

  // Real-time quest tracking for Chasqui Missions trigger
  const [questsStatus, setQuestsStatus] = useState(() => {
    const q = getDailyQuests();
    return {
      total: q.length,
      completed: q.filter((x) => x.completed).length,
      unclaimed: q.filter((x) => x.completed && !x.claimed).length,
    };
  });

  useEffect(() => {
    const update = () => {
      const q = getDailyQuests();
      setQuestsStatus({
        total: q.length,
        completed: q.filter((x) => x.completed).length,
        unclaimed: q.filter((x) => x.completed && !x.claimed).length,
      });
    };
    window.addEventListener(DAILY_QUESTS_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(DAILY_QUESTS_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const desktopGoalDropdownRef = useRef<HTMLDivElement>(null);

  // Compute top 3 superfoods for each Andean goal
  const topSuperfoodsByGoal = useMemo(() => {
    const map: Record<string, { name: string; score: number; emoji: string }[]> = {};
    for (const goal of ANDEAN_HEALTH_GOALS) {
      const sorted = [...BOLIVIAN_SUPERFOODS]
        .map((ing) => ({
          name: ing.name.split('/')[0].trim(),
          score: ing.goalAnalyses[goal.id]?.score ?? 0,
          emoji: ing.imageEmoji,
        }))
        .sort((a, b) => b.score - a.score);
      map[goal.id] = sorted.slice(0, 3);
    }
    return map;
  }, []);

  // Close goal modal on ESC
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowGoalModal(false);
        setShowMobileGoalModal(false);
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close desktop goal dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        desktopGoalDropdownRef.current &&
        !desktopGoalDropdownRef.current.contains(event.target as Node)
      ) {
        setShowGoalModal(false);
      }
    };

    if (showGoalModal) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showGoalModal]);

  // Close profile dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userProfileDropdownRef.current &&
        !userProfileDropdownRef.current.contains(event.target as Node)
      ) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileDropdown]);

  // Helper for Goal Icons
  const getGoalIcon = (goalId: string) => {
    switch (goalId) {
      case 'oxigenacion_altura':
        return Mountain;
      case 'control_glucemico':
        return Activity;
      case 'microbioma_ancestral':
        return Sparkles;
      case 'longevidad_antioxidante':
        return ShieldCheck;
      case 'fuerza_vital':
        return Zap;
      default:
        return Target;
    }
  };

  // Helper for Goal Theme Colors
  const getGoalColorStyle = (goalId: string) => {
    switch (goalId) {
      case 'oxigenacion_altura':
        return {
          bg: 'bg-sky-500/15',
          text: 'text-sky-400',
          border: 'border-sky-500/40',
          dot: 'bg-sky-400',
        };
      case 'control_glucemico':
        return {
          bg: 'bg-emerald-500/15',
          text: 'text-emerald-400',
          border: 'border-emerald-500/40',
          dot: 'bg-emerald-400',
        };
      case 'microbioma_ancestral':
        return {
          bg: 'bg-purple-500/15',
          text: 'text-purple-400',
          border: 'border-purple-500/40',
          dot: 'bg-purple-400',
        };
      case 'longevidad_antioxidante':
        return {
          bg: 'bg-rose-500/15',
          text: 'text-rose-400',
          border: 'border-rose-500/40',
          dot: 'bg-rose-400',
        };
      case 'fuerza_vital':
        return {
          bg: 'bg-amber-500/15',
          text: 'text-amber-400',
          border: 'border-amber-500/40',
          dot: 'bg-amber-400',
        };
      default:
        return {
          bg: 'bg-amber-500/15',
          text: 'text-amber-400',
          border: 'border-amber-500/40',
          dot: 'bg-amber-400',
        };
    }
  };

  const ActiveGoalIcon = getGoalIcon(state.activeGoal);
  const activeColorStyle = getGoalColorStyle(state.activeGoal);

  // Compute next tier XP for progress bar
  const currentTier = LEVEL_TIERS.find((t) => t.level === state.level) || LEVEL_TIERS[0];
  const nextTier = LEVEL_TIERS.find((t) => t.level === state.level + 1) || currentTier;
  const xpInTier = Math.max(0, state.xp - currentTier.minXp);
  const xpNeeded = Math.max(1, nextTier.minXp - currentTier.minXp);
  const progressPercent = Math.min(100, Math.round((xpInTier / xpNeeded) * 100));

  return (
    <header className="sticky top-0 z-40 w-full shrink-0 border-b border-[#2e2621] bg-[#120f0d]/95 backdrop-blur-xl shadow-lg pt-[env(safe-area-inset-top,0.5rem)]">
      {/* Authentic Andean Aguayo Ribbon along header border */}
      <div className="w-full h-1 aguayo-ribbon" />

      {/* ============================================================= */}
      {/* ROW 1: BRAND LOGO, GOAL QUICK SELECTOR & USER ACTIONS         */}
      {/* ============================================================= */}
      <div className="w-full px-2.5">
        <div className="flex items-center justify-between h-12 gap-1.5">
          {/* Brand Identity */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex items-center justify-center h-8 w-8 rounded-xl bg-gradient-to-br from-rose-700 via-amber-600 to-emerald-700 p-0.5 shadow-lg shadow-rose-950/40 shrink-0">
              <img
                src="/icon.svg"
                alt="NutriAndina Logo"
                className="h-full w-full object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <h1 className="text-xs font-black text-stone-100 tracking-tight font-serif leading-none">
                  NutriAndina
                </h1>
                <span className="text-[7.5px] font-bold text-amber-200 bg-gradient-to-r from-rose-950/90 to-amber-950/90 border border-rose-500/40 px-1 py-0.2 rounded shadow-sm">
                  LITE
                </span>
              </div>
            </div>
          </div>

          {/* DESKTOP GOAL SELECTOR DROPDOWN (Hidden in strict Android-Lite portrait frame) */}
          <div className="relative hidden" ref={desktopGoalDropdownRef}>
            <button
              type="button"
              id="desktop-goal-selector-btn"
              onClick={() => setShowGoalModal((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1a1613] hover:bg-[#241e1a] border border-[#3d322b] hover:border-amber-500/50 text-stone-100 transition shadow-sm cursor-pointer group"
              title="Cambiar objetivo de salud andino"
              aria-label="Abrir selector de metas andinas"
              aria-expanded={showGoalModal}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[10.5px] uppercase font-bold text-stone-400 tracking-wider">
                  Meta:
                </span>
                <div className="flex items-center gap-1.5 font-bold text-xs text-amber-300 group-hover:text-amber-200">
                  <div className={`p-1 rounded-lg ${activeColorStyle.bg} ${activeColorStyle.text}`}>
                    <ActiveGoalIcon className="w-3.5 h-3.5" />
                  </div>
                  <span>{activeGoalDef.shortTitle}</span>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-amber-400 bg-amber-950/70 border border-amber-800/50 px-2 py-0.5 rounded-md ml-1 group-hover:bg-amber-900/80 transition flex items-center gap-1">
                <span>Cambiar</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${
                    showGoalModal ? 'rotate-180 text-amber-300' : 'text-amber-400'
                  }`}
                />
              </span>
            </button>

            {/* Desktop Anchored Dropdown Menu */}
            <AnimatePresence>
              {showGoalModal && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute left-0 top-full mt-2 w-[430px] bg-[#161210] border border-[#3d322b] rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[min(520px,80vh)]"
                >
                  <div className="h-1 aguayo-ribbon shrink-0" />
                  <div className="p-3 border-b border-[#2e2621] flex items-center justify-between bg-[#191411]">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                        <Target className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-stone-200">
                          Metas Nutricionales Andinas
                        </h3>
                        <p className="text-[10px] text-stone-400">
                          Reordena los superalimentos según tu objetivo
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowGoalModal(false)}
                      className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition cursor-pointer"
                      aria-label="Cerrar lista de metas"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-2 space-y-1.5 overflow-y-auto overscroll-contain flex-1">
                    {ANDEAN_HEALTH_GOALS.map((goal) => {
                      const isGoalActive = state.activeGoal === goal.id;
                      const GoalIcon = getGoalIcon(goal.id);
                      const colorStyle = getGoalColorStyle(goal.id);

                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => {
                            haptics.trigger('selection');
                            setActiveGoal(goal.id as AndeanHealthGoal);
                            setShowGoalModal(false);
                            if (activeTab !== 'pantry') setActiveTab('pantry');
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 flex items-center gap-3 cursor-pointer group ${
                            isGoalActive
                              ? 'bg-[#241c17] border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                              : 'bg-[#181412] border-[#2e251e] hover:border-stone-600 hover:bg-[#201a16]'
                          }`}
                        >
                          <div className={`p-2 rounded-xl ${colorStyle.bg} ${colorStyle.text} shrink-0`}>
                            <GoalIcon className="w-4 h-4" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1.5">
                              <h4
                                className={`text-xs font-bold truncate ${
                                  isGoalActive
                                    ? 'text-amber-300'
                                    : 'text-stone-100 group-hover:text-amber-200'
                                }`}
                              >
                                {goal.title}
                              </h4>
                              {isGoalActive ? (
                                <span className="px-2 py-0.2 rounded-full text-[9.5px] font-bold bg-amber-400 text-stone-950 shrink-0 flex items-center gap-0.5 shadow-xs">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" /> Activa
                                </span>
                              ) : (
                                <span className="text-[10px] text-amber-400/80 group-hover:text-amber-300 font-semibold opacity-0 group-hover:opacity-100 transition shrink-0">
                                  Elegir →
                                </span>
                              )}
                            </div>

                            {/* Top 3 foods compact preview with scores */}
                            {topSuperfoodsByGoal[goal.id] && (
                              <div className="flex items-center gap-1.5 text-[10px] text-stone-400 mt-1 truncate">
                                <span className="text-amber-400/90 font-medium shrink-0">Top:</span>
                                {topSuperfoodsByGoal[goal.id].map((sf, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-0.5 bg-stone-900/90 px-1.5 py-0.2 rounded border border-stone-800 text-stone-300"
                                  >
                                    <span>{sf.emoji}</span>
                                    <span className="truncate max-w-[65px]">{sf.name}</span>
                                    <span className="text-emerald-400 font-mono text-[9px] font-bold">
                                      {sf.score}%
                                    </span>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-2.5 bg-[#14100e] border-t border-[#2a221c] text-center text-[10.5px] text-stone-400">
                    💡 Al cambiar de meta, los 20 superalimentos se ordenan según tu objetivo.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Stats & Quick Controls - Divisibles y ajustados al tamaño */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 overflow-x-auto no-scrollbar py-0.5">
            {/* GRUPO 1: META NUTRICIONAL ANDINA (Compacto para Android-Lite) */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                id="mobile-goal-selector-btn"
                onClick={() => setShowMobileGoalModal(true)}
                className="flex items-center gap-1 h-8 px-2 rounded-xl bg-[#1a1613] hover:bg-[#251f1a] border border-amber-500/40 text-stone-100 transition shadow-sm active:scale-95 text-left cursor-pointer"
                title="Cambiar objetivo de salud andino"
                aria-label="Abrir selector de metas andinas"
              >
                <div className={`p-1 rounded-md ${activeColorStyle.bg} ${activeColorStyle.text}`}>
                  <ActiveGoalIcon className="w-3 h-3 shrink-0" />
                </div>
                <div className="min-w-0 pr-0.5">
                  <span className="text-[7.5px] uppercase font-bold text-stone-400 block leading-none">
                    Meta
                  </span>
                  <span className="text-[10px] font-bold text-amber-300 truncate block max-w-[62px]">
                    {activeGoalDef.shortTitle}
                  </span>
                </div>
                <ChevronDown className="w-2.5 h-2.5 text-stone-400 shrink-0" />
              </button>
            </div>

            {/* Divisor 1 */}
            <div className="h-5 w-px bg-stone-700/60 hidden sm:block shrink-0" />

            {/* GRUPO 2: ACCIONES DE ENGAGEMENT & MOTIVACIÓN (Consejo, Misiones, Racha) */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {/* Consejo del Día Push-Up Trigger Button */}
              <button
                type="button"
                id="navbar-ancestral-tip-btn"
                onClick={() => {
                  haptics.trigger('light');
                  openAncestralTipModal();
                }}
                className="flex items-center justify-center gap-1.5 h-9 bg-gradient-to-r from-amber-950/80 via-[#201712] to-amber-900/60 hover:from-amber-900 hover:to-amber-800/80 border border-amber-500/40 hover:border-amber-400 px-2 sm:px-2.5 rounded-xl text-xs font-bold text-amber-300 hover:text-amber-100 shadow-sm transition cursor-pointer shrink-0 active:scale-95 group"
                title="Abrir Consejo del Día (Sabiduría Andina)"
                aria-label="Abrir Consejo del Día"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-12 transition-transform shrink-0" />
                <span className="font-extrabold tracking-tight whitespace-nowrap hidden sm:inline">Consejo</span>
              </button>

              {/* Chasqui Quests Popup Trigger Button */}
              <button
                type="button"
                id="navbar-chasqui-quests-btn"
                onClick={() => {
                  haptics.trigger('selection');
                  setIsChasquiQuestsOpen(true);
                }}
                className="flex items-center justify-center gap-1.5 h-9 bg-gradient-to-r from-amber-950/90 via-[#231710] to-amber-900/80 hover:from-amber-900 hover:to-orange-950 border border-amber-500/50 hover:border-amber-400 px-2 sm:px-2.5 rounded-xl text-xs font-bold text-amber-300 hover:text-amber-100 shadow-sm hover:shadow-[0_0_12px_rgba(245,158,11,0.3)] transition cursor-pointer shrink-0 active:scale-95 group relative"
                title="Abrir Misiones del Chasqui (Ventana Emergente)"
                aria-label="Abrir Misiones del Chasqui"
              >
                <Scroll className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
                <span className="font-extrabold tracking-tight whitespace-nowrap flex items-center gap-1">
                  <span className="hidden sm:inline">Misiones</span>
                  <span className="text-amber-200 font-mono text-[10px] bg-black/40 px-1 py-0.2 rounded border border-amber-500/30">
                    {questsStatus.completed}/{questsStatus.total}
                  </span>
                </span>
                {questsStatus.unclaimed > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
                  </span>
                )}
              </button>

              {/* Daily Streak Retention Anchor */}
              <button
                type="button"
                id="navbar-streak-btn"
                onClick={() => {
                  haptics.trigger('light');
                  setShowStreakModal(true);
                }}
                className="flex items-center justify-center gap-1.5 h-9 bg-gradient-to-r from-orange-950/80 via-[#22130c] to-amber-950/80 border border-orange-500/50 hover:border-orange-400 px-2 sm:px-2.5 rounded-xl text-xs font-bold text-orange-300 hover:text-orange-200 shadow-sm hover:shadow-[0_0_12px_rgba(249,115,22,0.3)] transition cursor-pointer shrink-0 active:scale-95 group"
                title={`¡Racha de Exploración: ${state.currentStreak} ${state.currentStreak === 1 ? 'Día' : 'Días'}! Haz clic para ver detalles y multiplicador`}
                aria-label={`Racha de exploración: ${state.currentStreak} días`}
              >
                <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-400 group-hover:scale-110 transition-transform animate-pulse shrink-0 drop-shadow-[0_0_4px_rgba(249,115,22,0.6)]" />
                <span className="font-extrabold tracking-tight whitespace-nowrap text-[11px] sm:text-xs">
                  {state.currentStreak} {state.currentStreak === 1 ? 'd' : 'd'}
                </span>
              </button>
            </div>

            {/* Divisor 2 */}
            <div className="h-5 w-px bg-stone-700/60 hidden sm:block shrink-0" />

            {/* GRUPO 3: HERRAMIENTAS DEL SISTEMA (Tema, Guía Onboarding, Notificaciones) */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {/* Theme & Local Time Synchronization Trigger */}
              <button
                type="button"
                id="theme-switcher-btn"
                onClick={() => setShowThemeModal(true)}
                className={`h-9 px-2 sm:px-2.5 rounded-xl border transition cursor-pointer shrink-0 flex items-center justify-center gap-1.5 ${
                  resolvedTheme === 'textile'
                    ? 'bg-[#201815] border-rose-500/40 text-rose-300 hover:text-rose-200 hover:bg-[#281e1a]'
                    : 'bg-[#171412] border-[#2e2621] text-stone-300 hover:text-amber-300 hover:bg-[#201a16]'
                }`}
                title={`Diseño: ${themeStatus.scheduleDescription} (Clic para cambiar tema o ver horario)`}
                aria-label="Configuración de tema y horario local"
              >
                {resolvedTheme === 'textile' ? (
                  <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-pulse shrink-0" />
                ) : (
                  <Palette className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
                <span className="hidden xl:inline text-xs font-semibold">
                  {themeSetting === 'auto'
                    ? resolvedTheme === 'textile'
                      ? 'Textil (Auto)'
                      : 'Estándar (Auto)'
                    : themeSetting === 'textile'
                    ? 'Textil'
                    : 'Estándar'}
                </span>
              </button>

              {/* Onboarding Tour Trigger */}
              <button
                type="button"
                id="open-onboarding-tour-btn"
                onClick={() => setIsOnboardingOpen(true)}
                className="h-9 px-2 sm:px-2.5 rounded-xl bg-[#171412] border border-[#2e2621] text-stone-300 hover:text-amber-400 hover:bg-[#201a16] transition cursor-pointer shrink-0 flex items-center justify-center gap-1.5"
                title="Ver guía interactiva de bienvenida (Onboarding)"
                aria-label="Guía interactiva"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="hidden xl:inline text-xs font-semibold text-stone-200">Guía</span>
              </button>

              {/* Notifications Trigger */}
              <button
                type="button"
                onClick={() => setShowNotificationModal(true)}
                className="relative h-9 w-9 rounded-xl bg-[#171412] border border-[#2e2621] text-stone-300 hover:text-stone-100 hover:bg-[#201a16] transition cursor-pointer shrink-0 flex items-center justify-center"
                title="Ajustes de recordatorios diarios"
                aria-label="Notificaciones"
              >
                <Bell className="w-3.5 h-3.5" />
                {state.notificationsEnabled && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                )}
                {state.notificationsEnabled && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500" />
                )}
              </button>
            </div>

            {/* Divisor 3 */}
            <div className="h-5 w-px bg-stone-700/60 hidden sm:block shrink-0" />

            {/* GRUPO 4: PERFIL DE USUARIO, PROGRESO Y PWA */}
            <div className="relative flex items-center gap-1 sm:gap-1.5 shrink-0" ref={userProfileDropdownRef}>
              {/* User Profile & Progress Trigger Button */}
              <button
                type="button"
                id="navbar-avatar-btn"
                onClick={() => {
                  haptics.trigger('selection');
                  setShowProfileDropdown((prev) => !prev);
                }}
                className={`flex items-center gap-1.5 h-9 px-2 sm:px-2.5 rounded-xl border transition shadow-sm cursor-pointer shrink-0 ${
                  showProfileDropdown || showSettingsModal || activeTab === 'settings'
                    ? 'bg-amber-500/25 border-amber-400 text-amber-200 ring-1 ring-amber-400/50'
                    : 'bg-[#171412] border-[#2e2621] text-stone-300 hover:border-amber-500/50 hover:bg-[#201a16] hover:text-white'
                }`}
                title={`Perfil de ${state.playerName} • Nivel ${state.level} (Progreso, Insignias y Configuración)`}
                aria-label="Perfil de usuario y progreso del jugador"
                aria-expanded={showProfileDropdown}
                aria-haspopup="true"
              >
                {/* Profile Icon with Active Dot */}
                <div className="relative flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-emerald-400 ring-2 ring-stone-950" />
                </div>

                {/* Andean Avatar Mini Badge */}
                <AndeanAvatarBadge avatarId={state.avatarId} size="xs" />

                {/* Level / Badges Badge */}
                <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-extrabold font-mono">
                  <span>Nv.{state.level}</span>
                </span>

                <ChevronDown
                  className={`w-3 h-3 text-stone-400 transition-transform duration-200 ${
                    showProfileDropdown ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              </button>

              {/* User Profile Quick Dropdown Popover */}
              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-2xl bg-[#140f0c] border border-[#382b22] shadow-2xl p-3 z-50 overflow-hidden text-left"
                  >
                    {/* Header Ribbon */}
                    <div className="h-1 -mx-3 -mt-3 mb-3 aguayo-ribbon" />

                    {/* Player Info Card */}
                    <div className="p-2.5 rounded-xl bg-[#1b1511] border border-[#2e231b] flex items-center gap-3">
                      <div className="relative">
                        <AndeanAvatarBadge avatarId={state.avatarId} size="md" />
                        <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-stone-950 text-[9px] font-black font-mono">
                          Nv.{state.level}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-xs font-black text-stone-100 truncate">
                            {state.playerName}
                          </h4>
                          <span className="text-[10px] text-amber-400 font-mono font-bold">
                            {state.xp} XP
                          </span>
                        </div>
                        <p className="text-[10px] font-semibold text-amber-300/90 truncate">
                          {state.levelTitle}
                        </p>
                        <div className="flex items-center gap-1.5 text-[9px] text-stone-400 mt-0.5">
                          <MapPin className="w-2.5 h-2.5 text-rose-400 shrink-0" />
                          <span className="truncate">{state.playerCity} ({state.playerAltitudeMeters}m)</span>
                        </div>
                      </div>
                    </div>

                    {/* XP Progress Bar to next level */}
                    <div className="mt-2.5 px-1 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-stone-400">Progreso al Nivel {state.level + 1}</span>
                        <span className="text-amber-400 font-bold">{progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-400 rounded-full transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Stats pills */}
                    <div className="grid grid-cols-3 gap-1.5 mt-2.5 pt-2 border-t border-[#261d17] text-center">
                      <div className="p-1.5 rounded-lg bg-stone-900/60 border border-stone-800">
                        <div className="text-[11px] font-bold text-amber-300 font-mono">
                          {state.unlockedBadges.length}
                        </div>
                        <div className="text-[9px] text-stone-400">Insignias</div>
                      </div>
                      <div className="p-1.5 rounded-lg bg-stone-900/60 border border-stone-800">
                        <div className="text-[11px] font-bold text-rose-400 font-mono">
                          {state.currentStreak} d
                        </div>
                        <div className="text-[9px] text-stone-400">Racha</div>
                      </div>
                      <div className="p-1.5 rounded-lg bg-stone-900/60 border border-stone-800">
                        <div className="text-[11px] font-bold text-emerald-400 font-mono">
                          {state.unlockedIngredients.length}/20
                        </div>
                        <div className="text-[9px] text-stone-400">Descubiertos</div>
                      </div>
                    </div>

                    {/* Quick Navigation Action Buttons */}
                    <div className="mt-3 space-y-1 pt-2 border-t border-[#261d17]">
                      {/* Button 1: Progreso del Jugador e Insignias */}
                      <button
                        type="button"
                        id="user-dropdown-progress-btn"
                        onClick={() => {
                          haptics.trigger('selection');
                          setShowProfileDropdown(false);
                          setSettingsInitialTab('progress');
                          setShowSettingsModal(true);
                        }}
                        className="w-full p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-left flex items-center justify-between text-xs text-amber-200 font-bold transition group cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
                          <div>
                            <div>Progreso del Jugador & Insignias</div>
                            <div className="text-[9.5px] font-normal text-amber-300/80">
                              Nivel {state.level}, XP y vitrina de medallas
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      </button>

                      {/* Button 2: Configuración de la Cuenta */}
                      <button
                        type="button"
                        id="user-dropdown-settings-btn"
                        onClick={() => {
                          haptics.trigger('selection');
                          setShowProfileDropdown(false);
                          setSettingsInitialTab('profile');
                          setShowSettingsModal(true);
                        }}
                        className="w-full p-2 rounded-xl hover:bg-stone-900 border border-transparent hover:border-stone-800 text-left flex items-center justify-between text-xs text-stone-200 transition group cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Sliders className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform shrink-0" />
                          <div>
                            <div className="font-semibold text-stone-200">Configuración de la Cuenta</div>
                            <div className="text-[9.5px] text-stone-400">
                              Nombre, ciudad, altitud y meta de salud
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                      </button>

                      {/* Button 3: Cambiar Avatar Andino */}
                      <button
                        type="button"
                        id="user-dropdown-avatar-btn"
                        onClick={() => {
                          haptics.trigger('selection');
                          setShowProfileDropdown(false);
                          setSettingsInitialTab('avatar');
                          setShowSettingsModal(true);
                        }}
                        className="w-full p-2 rounded-xl hover:bg-stone-900 border border-transparent hover:border-stone-800 text-left flex items-center justify-between text-xs text-stone-300 transition group cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Compass className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
                          <div>
                            <div className="font-semibold text-stone-200">Cambiar Avatar Andino</div>
                            <div className="text-[9.5px] text-stone-400">
                              10 guardianes ancestrales de Bolivia
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* PWA Install Button */}
              <PWAInstallButton />
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================= */}
      {/* ROW 2: TOP DESKTOP & TABLET NAVIGATION TABS (Hidden in Android-Lite Shell) */}
      {/* ============================================================= */}
      <nav
        id="top-desktop-nav-tabs"
        className="hidden border-t border-[#231b17] bg-[#110e0c]/95 backdrop-blur-md"
        aria-label="Navegación principal superior"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between divide-x divide-stone-800/80 py-1">
            {[
              { id: 'exploration' as const, label: 'Aventura 3D', icon: Mountain },
              { id: 'pantry' as const, label: 'Alacena Virtual', icon: Layers, badge: 'Stock' },
              { id: 'kitchen' as const, label: 'Cocina Andina', icon: UtensilsCrossed },
              { id: 'challenges' as const, label: 'Desafíos', icon: Award },
              { id: 'map' as const, label: 'Mapa Biocultural', icon: Compass },
              { id: 'community' as const, label: 'Comunidad', icon: Users },
              { id: 'guides' as const, label: 'Guías', icon: BookOpen },
            ].map((tabItem) => {
              const isActive = activeTab === tabItem.id;
              const TabIcon = tabItem.icon;
              return (
                <button
                  key={tabItem.id}
                  type="button"
                  id={`top-nav-tab-${tabItem.id}`}
                  onClick={() => {
                    haptics.trigger('selection');
                    setActiveTab(tabItem.id);
                  }}
                  className={`flex-1 py-2 px-2.5 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer relative group ${
                    isActive
                      ? 'text-amber-300 bg-gradient-to-b from-amber-950/40 via-amber-950/20 to-transparent'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-[#1a1411]/60'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <TabIcon
                    className={`w-3.5 h-3.5 transition-transform group-hover:scale-110 shrink-0 ${
                      isActive ? 'text-amber-400' : 'text-stone-400'
                    }`}
                  />
                  <span className="truncate">{tabItem.label}</span>
                  {tabItem.badge && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                      {tabItem.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ============================================================= */}
      {/* MODAL / DROPDOWN MOVIL DE METAS NUTRICIONALES ANDINAS         */}
      {/* Compacto, 100% visible en cualquier pantalla sin cortes       */}
      {/* ============================================================= */}
      <AnimatePresence>
        {showMobileGoalModal && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md p-3 pt-16"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-goal-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileGoalModal(false)}
              className="absolute inset-0 cursor-pointer"
            />

            {/* Dropdown Container */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="relative w-full max-w-sm max-h-[82vh] bg-[#161210] border border-[#3d322b] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left z-10"
            >
              <div className="h-1 aguayo-ribbon shrink-0" />

              <div className="p-3.5 border-b border-[#2e2621] flex items-center justify-between bg-[#191411]">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <h2
                      id="mobile-goal-modal-title"
                      className="text-xs font-bold text-stone-100"
                    >
                      Metas Nutricionales Andinas
                    </h2>
                    <p className="text-[10px] text-stone-400">
                      Selecciona para reordenar la Alacena
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMobileGoalModal(false)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition cursor-pointer"
                  aria-label="Cerrar lista de metas"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-2 space-y-1.5 overflow-y-auto overscroll-contain flex-1">
                {ANDEAN_HEALTH_GOALS.map((goal) => {
                  const isGoalActive = state.activeGoal === goal.id;
                  const GoalIcon = getGoalIcon(goal.id);
                  const colorStyle = getGoalColorStyle(goal.id);

                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => {
                        haptics.trigger('selection');
                        setActiveGoal(goal.id as AndeanHealthGoal);
                        setShowMobileGoalModal(false);
                        if (activeTab !== 'pantry') setActiveTab('pantry');
                      }}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 flex items-center gap-3 cursor-pointer group active:scale-[0.98] ${
                        isGoalActive
                          ? 'bg-[#241c17] border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                          : 'bg-[#181412] border-[#2e251e] hover:border-stone-600 hover:bg-[#201a16]'
                      }`}
                    >
                      <div className={`p-2 rounded-xl ${colorStyle.bg} ${colorStyle.text} shrink-0`}>
                        <GoalIcon className="w-4 h-4" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1.5">
                          <h4
                            className={`text-xs font-bold truncate ${
                              isGoalActive ? 'text-amber-300' : 'text-stone-100'
                            }`}
                          >
                            {goal.title}
                          </h4>
                          {isGoalActive && (
                            <span className="px-2 py-0.2 rounded-full text-[9.5px] font-bold bg-amber-400 text-stone-950 shrink-0 flex items-center gap-0.5">
                              <Check className="w-2.5 h-2.5 stroke-[3]" /> Activa
                            </span>
                          )}
                        </div>

                        {/* Top foods compact preview with scores */}
                        {topSuperfoodsByGoal[goal.id] && (
                          <div className="flex items-center gap-1.5 text-[10px] text-stone-400 mt-1 truncate">
                            <span className="text-amber-400/90 font-medium shrink-0">Top:</span>
                            {topSuperfoodsByGoal[goal.id].map((sf, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-0.5 bg-stone-900/90 px-1.5 py-0.2 rounded border border-stone-800 text-stone-300"
                              >
                                <span>{sf.emoji}</span>
                                <span className="truncate max-w-[65px]">{sf.name}</span>
                                <span className="text-emerald-400 font-mono text-[9px] font-bold">
                                  {sf.score}%
                                </span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-2.5 bg-[#14100e] border-t border-[#2a221c] text-center text-[10.5px] text-stone-400">
                💡 Los 20 superalimentos se ordenan automáticamente según tu objetivo.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Unified Settings & Avatar Selection Modal */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        initialTab={settingsInitialTab}
        onNavigateTab={(tab) => {
          setShowSettingsModal(false);
          setActiveTab(tab as ActiveTab);
        }}
      />

      {/* Notification Settings Modal */}
      <NotificationSettingsModal
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
      />

      {/* Profile & Avatar Modal */}
      <AndeanProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        initialTab="profile"
        onNavigateTab={(tab) => {
          setShowProfileModal(false);
          setActiveTab(tab as ActiveTab);
        }}
      />

      {/* Theme & Local Time Synchronization Modal */}
      <ThemeSwitcherModal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
      />

      {/* Streak & Retention Details Modal */}
      <StreakDetailsModal
        isOpen={showStreakModal}
        onClose={() => setShowStreakModal(false)}
        onNavigateTab={setActiveTab}
      />
    </header>
  );
};


