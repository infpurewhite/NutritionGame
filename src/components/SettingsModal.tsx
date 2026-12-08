import React, { useState } from 'react';
import {
  X,
  Check,
  Sparkles,
  ShieldCheck,
  User,
  Bell,
  Palette,
  Compass,
  Mountain,
  MapPin,
  Clock,
  Droplets,
  Vibrate,
  VibrateOff,
  Eye,
  Sliders,
  CheckCircle2,
  Footprints,
  Award,
  Lock,
  Flame,
  Trophy,
  ChevronRight,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { ANDEAN_AVATARS, getAvatarById } from '../data/andeanAvatars';
import { GAMIFICATION_BADGES } from '../data/challengesData';
import { AndeanFullBodyAvatar } from './AndeanFullBodyAvatar';
import { haptics } from '../utils/haptics';

export type SettingsTab = 'profile' | 'progress' | 'avatar' | 'notifications' | 'theme';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: SettingsTab | undefined;
  onNavigateTab?: ((tab: string) => void) | undefined;
}

const BOLIVIAN_CITIES = [
  { name: 'La Paz', altitude: 3640, region: 'Altiplano' },
  { name: 'El Alto', altitude: 4150, region: 'Altiplano' },
  { name: 'Oruro', altitude: 3735, region: 'Altiplano' },
  { name: 'Potosí', altitude: 4067, region: 'Altiplano' },
  { name: 'Cochabamba', altitude: 2558, region: 'Valles' },
  { name: 'Sucre', altitude: 2790, region: 'Valles' },
  { name: 'Tarija', altitude: 1854, region: 'Valles' },
  { name: 'Santa Cruz', altitude: 416, region: 'Llanos' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'profile',
  onNavigateTab,
}) => {
  const {
    state,
    setPlayerAvatar,
    updatePlayerProfile,
    toggleNotifications,
    setNotificationReminderHour,
    triggerDailyNutritionGoalReminder,
    triggerAltitudeHydrationReminder,
    activeGoalDef,
    themeSetting,
    setThemeSetting,
    resolvedTheme,
  } = useNutritionGame();

  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);

  // Compute XP tier progression
  const currentTierBase = (state.level - 1) * 300;
  const nextTierTarget = state.level * 300;
  const xpInTier = Math.max(0, state.xp - currentTierBase);
  const xpNeeded = nextTierTarget - currentTierBase;
  const progressPercent = Math.min(100, Math.round((xpInTier / xpNeeded) * 100));
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(state.avatarId || 'oso_jukumari');
  const [avatarViewMode, setAvatarViewMode] = useState<'face' | 'body' | 'both'>('body');
  const [confirmedAvatar, setConfirmedAvatar] = useState(false);

  // Profile states
  const [name, setName] = useState<string>(state.playerName);
  const [city, setCity] = useState<string>(state.playerCity);
  const [altitude, setAltitude] = useState<number>(state.playerAltitudeMeters);
  const [profileSaved, setProfileSaved] = useState(false);

  // Notifications states
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [notifSuccessMsg, setNotifSuccessMsg] = useState<string | null>(null);

  // Haptics
  const [hapticsEnabled, setHapticsEnabled] = useState(haptics.isEnabled());

  // Reset tab if modal reopens with specific tab
  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSelectedAvatarId(state.avatarId || 'oso_jukumari');
    }
  }, [isOpen, initialTab, state.avatarId]);

  if (!isOpen) return null;

  const currentAvatar = getAvatarById(selectedAvatarId);

  const handleSelectAvatar = (id: string) => {
    haptics.trigger('selection');
    setSelectedAvatarId(id);
  };

  const handleConfirmAvatar = () => {
    haptics.trigger('success');
    setPlayerAvatar(selectedAvatarId);
    setConfirmedAvatar(true);
    setTimeout(() => {
      setConfirmedAvatar(false);
    }, 1500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    haptics.trigger('success');
    updatePlayerProfile(name.trim(), city.trim(), Number(altitude) || 3640, selectedAvatarId);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleSelectCity = (c: typeof BOLIVIAN_CITIES[0]) => {
    haptics.trigger('selection');
    setCity(c.name);
    setAltitude(c.altitude);
  };

  const handleToggleHaptics = () => {
    const newState = haptics.toggle();
    setHapticsEnabled(newState);
  };

  const handleTestGoalPush = async () => {
    setIsSendingTest(true);
    try {
      await triggerDailyNutritionGoalReminder();
      setNotifSuccessMsg('¡Recordatorio push enviado mediante el Service Worker!');
    } catch {
      setNotifSuccessMsg('Aviso enviado en pantalla.');
    } finally {
      setIsSendingTest(false);
      setTimeout(() => setNotifSuccessMsg(null), 3500);
    }
  };

  const handleTestHydration = async () => {
    setIsSendingTest(true);
    try {
      await triggerAltitudeHydrationReminder();
      setNotifSuccessMsg('¡Aviso de hidratación andina enviado!');
    } catch {
      setNotifSuccessMsg('Alerta despachada en pantalla.');
    } finally {
      setIsSendingTest(false);
      setTimeout(() => setNotifSuccessMsg(null), 3500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-labelledby="settings-modal-title"
      aria-modal="true"
    >
      <div className="relative w-full max-w-[430px] rounded-3xl bg-[#130f0d] border border-[#2d231b] shadow-2xl my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Andean Aguayo Ribbon Banner */}
        <div className="h-1.5 w-full aguayo-ribbon shrink-0" />

        {/* Modal Header */}
        <div className="p-4 pb-3 border-b border-[#292019] flex items-center justify-between gap-2 bg-[#17120f] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-600/30 to-rose-600/30 border border-amber-500/40 text-amber-300 flex items-center justify-center shrink-0">
              <Sliders className="w-4 h-4 text-amber-400" />
            </div>
            <div className="min-w-0">
              <h2 id="settings-modal-title" className="text-base font-black text-stone-100 font-serif truncate">
                Ajustes & Configuración
              </h2>
              <p className="text-[10px] text-stone-400 truncate">
                Personaliza tu avatar andino y preferencias
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-[#231b16] border border-transparent hover:border-[#382b22] transition cursor-pointer shrink-0"
            aria-label="Cerrar ajustes"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Navigation Options (Tabs) */}
        <div className="flex items-center gap-1 p-2 bg-[#0e0b09] border-b border-[#251c16] overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            id="settings-tab-profile"
            onClick={() => {
              haptics.trigger('selection');
              setActiveTab('profile');
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'profile'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-[#181310] border border-transparent'
            }`}
          >
            <User className="w-3.5 h-3.5 text-rose-400" />
            <span>Perfil</span>
          </button>

          <button
            type="button"
            id="settings-tab-progress"
            onClick={() => {
              haptics.trigger('selection');
              setActiveTab('progress');
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'progress'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-[#181310] border border-transparent'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Progreso</span>
          </button>

          <button
            type="button"
            id="settings-tab-avatar"
            onClick={() => {
              haptics.trigger('selection');
              setActiveTab('avatar');
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'avatar'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-[#181310] border border-transparent'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Avatar</span>
          </button>

          <button
            type="button"
            id="settings-tab-notifications"
            onClick={() => {
              haptics.trigger('selection');
              setActiveTab('notifications');
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'notifications'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-[#181310] border border-transparent'
            }`}
          >
            <Bell className="w-3.5 h-3.5 text-emerald-400" />
            <span>Alertas</span>
          </button>

          <button
            type="button"
            id="settings-tab-theme"
            onClick={() => {
              haptics.trigger('selection');
              setActiveTab('theme');
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] ${
              activeTab === 'theme'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-[#181310] border border-transparent'
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-purple-400" />
            <span>Tema</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1 overscroll-contain">
          {/* ============================================================= */}
          {/* OPTION 0: PROGRESO DEL JUGADOR, NIVEL E INSIGNIAS ANDINAS     */}
          {/* ============================================================= */}
          {activeTab === 'progress' && (
            <div className="space-y-4">
              {/* Level & Rank Hero Banner */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#1d1612] via-[#241a14] to-[#1a120e] border border-amber-500/40 shadow-lg space-y-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-amber-500/60 bg-stone-900 shadow-md">
                      <img
                        src={currentAvatar.imageUrl}
                        alt={currentAvatar.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-stone-950 text-[9px] font-black font-mono shadow">
                      Nv.{state.level}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="text-sm font-black text-stone-100 truncate">
                        {state.playerName}
                      </h3>
                      <span className="text-xs font-black text-amber-400 font-mono">
                        {state.xp} XP
                      </span>
                    </div>
                    <p className="text-xs font-bold text-amber-300/90 truncate">
                      {state.levelTitle}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-stone-400 mt-0.5">
                      <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                      <span className="truncate">{state.playerCity} ({state.playerAltitudeMeters} msnm)</span>
                    </div>
                  </div>
                </div>

                {/* XP Progress Bar */}
                <div className="space-y-1.5 pt-1 border-t border-stone-800/80">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="text-stone-300">
                      Progreso hacia el Nivel {state.level + 1}
                    </span>
                    <span className="text-amber-400 font-bold">
                      {xpInTier} / {xpNeeded} XP ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-stone-950 rounded-full overflow-hidden border border-stone-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-400 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Exploration Stat Badges */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="p-2 rounded-xl bg-stone-950/60 border border-stone-800/90">
                    <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-black font-mono">
                      <Award className="w-3.5 h-3.5" />
                      <span>{state.unlockedBadges.length} / {GAMIFICATION_BADGES.length}</span>
                    </div>
                    <div className="text-[9.5px] text-stone-400 mt-0.5">Insignias</div>
                  </div>

                  <div className="p-2 rounded-xl bg-stone-950/60 border border-stone-800/90">
                    <div className="flex items-center justify-center gap-1 text-rose-400 text-xs font-black font-mono">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{state.currentStreak} días</span>
                    </div>
                    <div className="text-[9.5px] text-stone-400 mt-0.5">Racha Activa</div>
                  </div>

                  <div className="p-2 rounded-xl bg-stone-950/60 border border-stone-800/90">
                    <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs font-black font-mono">
                      <Mountain className="w-3.5 h-3.5" />
                      <span>{state.unlockedIngredients.length} / 20</span>
                    </div>
                    <div className="text-[9.5px] text-stone-400 mt-0.5">Alimentos</div>
                  </div>
                </div>
              </div>

              {/* Insignias Andinas Vitrina */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-black text-stone-200 uppercase tracking-wider">
                      Insignias & Logros del Chasqui ({state.unlockedBadges.length}/{GAMIFICATION_BADGES.length})
                    </h4>
                  </div>
                  <span className="text-[10px] text-amber-400/90 font-mono">
                    {Math.round((state.unlockedBadges.length / GAMIFICATION_BADGES.length) * 100)}% Completado
                  </span>
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {GAMIFICATION_BADGES.map((badge) => {
                    const isUnlocked = state.unlockedBadges.includes(badge.id);

                    return (
                      <div
                        key={badge.id}
                        className={`p-3 rounded-2xl border transition-all flex items-start gap-3 text-left ${
                          isUnlocked
                            ? 'bg-[#1b1510] border-amber-500/50 shadow-sm'
                            : 'bg-[#100d0b] border-stone-800/70 opacity-65'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border mt-0.5 ${
                            isUnlocked
                              ? 'bg-gradient-to-tr from-amber-600 to-yellow-500 text-stone-950 border-amber-300 shadow-sm'
                              : 'bg-stone-900 text-stone-600 border-stone-800'
                          }`}
                        >
                          {isUnlocked ? (
                            <Award className="w-5 h-5 stroke-[2.2]" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h5 className={`text-xs font-bold truncate ${isUnlocked ? 'text-stone-100' : 'text-stone-400'}`}>
                              {badge.title}
                            </h5>
                            {isUnlocked ? (
                              <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold shrink-0 flex items-center gap-0.5">
                                <Check className="w-2.5 h-2.5" /> Desbloqueada
                              </span>
                            ) : (
                              <span className="text-[9.5px] font-mono text-stone-500 shrink-0">
                                Bloqueada
                              </span>
                            )}
                          </div>
                          <p className="text-[10.5px] text-stone-400 mt-0.5 line-clamp-2 leading-relaxed">
                            {badge.description}
                          </p>
                          <div className="flex items-center justify-between mt-1 text-[10px]">
                            <span className="font-bold text-amber-400 font-mono">
                              +{badge.xpReward} XP
                            </span>
                            <span className="text-stone-500 uppercase text-[8.5px]">
                              {badge.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action: Go to challenges view if requested */}
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateTab('challenges');
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-98 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Ver Desafíos y Misiones Diarias del Chasqui</span>
                </button>
              )}
            </div>
          )}
          {/* ============================================================= */}
          {/* OPTION 1: SELECCIÓN DE AVATAR (ENFOQUE EN CONTRASTE)           */}
          {/* ============================================================= */}
          {activeTab === 'avatar' && (
            <div className="space-y-4">
              {/* Contrast Mode & View Controls */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-bold text-stone-200 uppercase tracking-wider">
                    Figura en Alto Contraste
                  </span>
                </div>

                {/* Switcher: Solo el Rostro vs Cuerpo Entero */}
                <div className="flex items-center p-0.5 rounded-xl bg-[#090706] border border-[#2b221b]">
                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setAvatarViewMode('face');
                    }}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black transition cursor-pointer ${
                      avatarViewMode === 'face'
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Solo Rostro
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setAvatarViewMode('body');
                    }}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black transition cursor-pointer ${
                      avatarViewMode === 'body'
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Cuerpo Entero
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setAvatarViewMode('both');
                    }}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black transition cursor-pointer ${
                      avatarViewMode === 'both'
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Ambos
                  </button>
                </div>
              </div>

              {/* HIGH CONTRAST SHOWCASE PEDESTAL */}
              <div className="relative rounded-3xl bg-gradient-to-b from-[#241a14] via-[#140e0b] to-[#0a0705] border-2 border-amber-500/50 p-4 shadow-[0_0_35px_rgba(245,158,11,0.18)] overflow-hidden flex flex-col items-center justify-center min-h-[220px]">
                {/* Luminous High-Contrast Studio Backlight */}
                <div className="absolute inset-0 bg-radial from-amber-500/20 via-orange-600/10 to-transparent pointer-events-none" />

                {/* Subtitle Badge */}
                <div className="absolute top-2.5 left-3 flex items-center gap-1.5 z-10">
                  <span className="px-2 py-0.5 rounded-md bg-stone-950/90 border border-amber-500/50 text-amber-300 text-[9.5px] font-black uppercase tracking-wider backdrop-blur-sm">
                    {avatarViewMode === 'face'
                      ? '👁️ Solo el Rostro'
                      : avatarViewMode === 'body'
                      ? '🧍 Cuerpo Entero'
                      : '⚡ Rostro y Cuerpo Entero'}
                  </span>
                </div>

                {/* Active Figure Rendering */}
                <div className="w-full flex items-center justify-center py-2 relative z-10">
                  {/* VIEW 1: SOLO EL ROSTRO (FACE ONLY IN HIGH CONTRAST) */}
                  {avatarViewMode === 'face' && (
                    <div className="flex flex-col items-center animate-in zoom-in-95 duration-200">
                      <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-300 shadow-2xl shadow-amber-500/30">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#0d0a08] border-2 border-white/20 shadow-inner flex items-center justify-center">
                          <img
                            src={currentAvatar.imageUrl}
                            alt={currentAvatar.name}
                            className="w-full h-full object-cover scale-110 drop-shadow-md"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        {/* High-contrast halo ring */}
                        <div className="absolute -inset-1 rounded-full border border-amber-400/40 pointer-events-none" />
                      </div>
                      <span className="text-[10px] text-amber-300/90 font-mono mt-2 font-bold">
                        Detalle Facial & Chullo Ancestral
                      </span>
                    </div>
                  )}

                  {/* VIEW 2: CUERPO ENTERO (WHOLE BODY IN HIGH CONTRAST) */}
                  {avatarViewMode === 'body' && (
                    <div className="flex flex-col items-center animate-in zoom-in-95 duration-200">
                      <AndeanFullBodyAvatar
                        avatarId={selectedAvatarId}
                        size="md"
                        animated={true}
                        showPedestal={true}
                        showShadow={true}
                        highContrast={true}
                      />
                    </div>
                  )}

                  {/* VIEW 3: AMBOS EN CONTRASTE (SIDE-BY-SIDE FACE & WHOLE BODY) */}
                  {avatarViewMode === 'both' && (
                    <div className="flex items-center justify-around w-full gap-3 animate-in zoom-in-95 duration-200">
                      {/* Face */}
                      <div className="flex flex-col items-center">
                        <div className="p-1 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 shadow-lg shadow-amber-950/60">
                          <div className="w-16 h-16 rounded-full overflow-hidden bg-[#0d0a08] border border-white/20">
                            <img
                              src={currentAvatar.imageUrl}
                              alt={currentAvatar.name}
                              className="w-full h-full object-cover scale-110"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                        <span className="text-[9.5px] font-bold text-amber-300 mt-1">Rostro</span>
                      </div>

                      {/* Divider */}
                      <div className="h-28 w-[1px] bg-gradient-to-b from-transparent via-amber-500/40 to-transparent" />

                      {/* Body */}
                      <div className="flex flex-col items-center">
                        <AndeanFullBodyAvatar
                          avatarId={selectedAvatarId}
                          size="sm"
                          animated={true}
                          showPedestal={true}
                          showShadow={true}
                          highContrast={true}
                        />
                        <span className="text-[9.5px] font-bold text-amber-300 mt-1">Cuerpo</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Avatar Info Card */}
                <div className="w-full mt-2 pt-2.5 border-t border-[#382b22] text-center space-y-1 relative z-10">
                  <div className="flex items-center justify-center gap-2">
                    <h3 className="text-sm font-black text-stone-100">{currentAvatar.name}</h3>
                    <span className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      {currentAvatar.archetype}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300 leading-snug px-1">
                    {currentAvatar.description}
                  </p>
                </div>
              </div>

              {/* Grid of Avatars */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
                    <span>Selecciona tu Explorador</span>
                  </span>
                  <span className="text-[10px] text-amber-400 font-mono">
                    {ANDEAN_AVATARS.length} Guardianes
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                  {ANDEAN_AVATARS.map((av) => {
                    const isSelected = selectedAvatarId === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => handleSelectAvatar(av.id)}
                        className={`group relative rounded-2xl p-2.5 text-left border transition-all duration-150 flex items-center gap-2.5 overflow-hidden cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-b from-[#2d1e16] to-[#17120f] border-amber-500 ring-2 ring-amber-500/40 shadow-md shadow-amber-950/40'
                            : 'bg-[#14100e] border-[#292019] hover:border-[#3e3026] hover:bg-[#1a1411]'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-sm z-10">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}

                        {/* Thumbnail */}
                        <div className={`rounded-full bg-gradient-to-tr ${av.accentBorder} p-[2px] shrink-0`}>
                          <img
                            src={av.imageUrl}
                            alt={av.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover bg-[#0d0a09] block"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-stone-100 truncate">{av.name}</div>
                          <div className="text-[9.5px] text-amber-300 font-mono truncate">
                            {av.nativeTitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Confirm Avatar Button */}
              <button
                type="button"
                onClick={handleConfirmAvatar}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 hover:brightness-110 text-white text-xs font-black uppercase tracking-wider shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                {confirmedAvatar ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>¡Avatar Guardado con Éxito!</span>
                  </>
                ) : (
                  <>
                    <Footprints className="w-4 h-4 text-white" />
                    <span>Confirmar {currentAvatar.name}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* ============================================================= */}
          {/* OPTION 2: IDENTIDAD & ALTITUD BOLIVIANA                        */}
          {/* ============================================================= */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Nombre del Explorador</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={25}
                  placeholder="Tu nombre o apodo andino..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0908] border border-[#2e241d] focus:border-amber-500 text-stone-100 text-xs focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>Ciudad de Residencia</span>
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {BOLIVIAN_CITIES.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => handleSelectCity(c)}
                      className={`p-2 rounded-xl text-left border transition text-xs cursor-pointer ${
                        city === c.name
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-[#0e0b09] border-[#261e18] text-stone-300 hover:bg-[#16110e]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{c.name}</span>
                        <span className="text-[10px] text-stone-500 font-mono">{c.altitude}m</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                    <Mountain className="w-3.5 h-3.5 text-amber-400" />
                    <span>Altitud Personalizada</span>
                  </label>
                  <span className="font-mono font-bold text-amber-400">{altitude} m s.n.m.</span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="4500"
                  step="50"
                  value={altitude}
                  onChange={(e) => setAltitude(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-rose-600 via-amber-600 to-rose-700 hover:brightness-110 text-white text-xs font-black uppercase tracking-wider shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                {profileSaved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>¡Perfil Biocultural Actualizado!</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Guardar Datos de Perfil</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* ============================================================= */}
          {/* OPTION 3: RECORDATORIOS & NOTIFICACIONES                       */}
          {/* ============================================================= */}
          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#0e0b09] border border-[#2b221b] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-stone-100">Notificaciones Diarias Push</h4>
                    <p className="text-[10.5px] text-stone-400">
                      Recordatorios de hidratación en altura y metas de superalimentos
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      toggleNotifications(!state.notificationsEnabled);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      state.notificationsEnabled ? 'bg-amber-500' : 'bg-stone-700'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        state.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-xs">
                  <span className="text-stone-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Horario de Recordatorio:</span>
                  </span>
                  <select
                    value={state.notificationReminderHour || 13}
                    onChange={(e) => setNotificationReminderHour(Number(e.target.value))}
                    className="bg-stone-900 border border-stone-700 rounded-lg px-2 py-1 text-amber-300 font-mono text-xs focus:outline-none"
                  >
                    {[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map((h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notification Test Buttons */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                  Probar Alertas en Dispositivo
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={isSendingTest}
                    onClick={handleTestGoalPush}
                    className="p-2.5 rounded-xl bg-[#17120f] border border-[#30251e] hover:border-amber-500/50 text-amber-300 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Alerta de Meta</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSendingTest}
                    onClick={handleTestHydration}
                    className="p-2.5 rounded-xl bg-[#17120f] border border-[#30251e] hover:border-cyan-500/50 text-cyan-300 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Hidratación</span>
                  </button>
                </div>

                {notifSuccessMsg && (
                  <p className="text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/40 p-2 rounded-xl text-center">
                    {notifSuccessMsg}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* OPTION 4: TEMA VISUAL & HÁPTICA                                */}
          {/* ============================================================= */}
          {activeTab === 'theme' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-300 uppercase tracking-wider block">
                  Modo de Apariencia
                </label>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setThemeSetting('auto');
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                      themeSetting === 'auto'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-200'
                        : 'bg-[#0e0b09] border-[#261e18] text-stone-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">Automático (Día / Noche)</div>
                      <div className="text-[10px] text-stone-400">
                        Cambia según la hora solar de Bolivia
                      </div>
                    </div>
                    {themeSetting === 'auto' && <Check className="w-4 h-4 text-amber-400" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setThemeSetting('textile');
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                      themeSetting === 'textile'
                        ? 'bg-rose-500/20 border-rose-500 text-rose-200'
                        : 'bg-[#0e0b09] border-[#261e18] text-stone-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">Aguayo Textil Andino</div>
                      <div className="text-[10px] text-stone-400">
                        Tejido tradicional con guardas incaicas
                      </div>
                    </div>
                    {themeSetting === 'textile' && <Check className="w-4 h-4 text-rose-400" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setThemeSetting('standard');
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                      themeSetting === 'standard'
                        ? 'bg-stone-800 border-amber-500 text-amber-200'
                        : 'bg-[#0e0b09] border-[#261e18] text-stone-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">Estándar Minimalista</div>
                      <div className="text-[10px] text-stone-400">
                        Tonalidades neutras de piedra volcánica
                      </div>
                    </div>
                    {themeSetting === 'standard' && <Check className="w-4 h-4 text-amber-400" />}
                  </button>
                </div>
              </div>

              {/* Haptic Feedback Toggle */}
              <div className="p-3 rounded-2xl bg-[#0e0b09] border border-[#2b221b] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {hapticsEnabled ? (
                    <Vibrate className="w-4 h-4 text-amber-400" />
                  ) : (
                    <VibrateOff className="w-4 h-4 text-stone-500" />
                  )}
                  <div>
                    <div className="text-xs font-bold text-stone-200">Respuesta Háptica (Vibración)</div>
                    <div className="text-[10px] text-stone-400">
                      Retroalimentación táctil en celulares
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleHaptics}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    hapticsEnabled
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400'
                  }`}
                >
                  {hapticsEnabled ? 'Activada' : 'Desactivada'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
