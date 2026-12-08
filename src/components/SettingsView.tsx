import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sliders,
  Compass,
  User,
  Bell,
  Palette,
  Check,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Eye,
  Footprints,
  Mountain,
  MapPin,
  Clock,
  Droplets,
  Vibrate,
  VibrateOff,
  Info,
  ChevronRight,
  Flame,
  Volume2,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { ANDEAN_AVATARS, getAvatarById } from '../data/andeanAvatars';
import { AndeanFullBodyAvatar } from './AndeanFullBodyAvatar';
import { haptics } from '../utils/haptics';

export type SettingsScreenTab = 'avatar' | 'profile' | 'notifications' | 'theme';
export type AvatarDisplayMode = 'face' | 'body' | 'both';

interface SettingsViewProps {
  initialTab?: SettingsScreenTab | undefined;
  onNavigateTab?: ((tab: any) => void) | undefined;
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

export const SettingsView: React.FC<SettingsViewProps> = ({
  initialTab = 'avatar',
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

  // Active configuration section
  const [activeSection, setActiveSection] = useState<SettingsScreenTab>(initialTab);

  // Avatar states
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(
    state.avatarId || 'oso_jukumari'
  );
  const [avatarViewMode, setAvatarViewMode] = useState<AvatarDisplayMode>(() => {
    try {
      const saved = localStorage.getItem('nutriandina_avatar_view_mode');
      if (saved === 'face' || saved === 'body' || saved === 'both') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'body';
  });
  const [avatarSaveFeedback, setAvatarSaveFeedback] = useState(false);

  // Profile states
  const [playerNameInput, setPlayerNameInput] = useState<string>(state.playerName);
  const [playerCityInput, setPlayerCityInput] = useState<string>(state.playerCity);
  const [playerAltitudeInput, setPlayerAltitudeInput] = useState<number>(
    state.playerAltitudeMeters
  );
  const [profileSaveFeedback, setProfileSaveFeedback] = useState(false);

  // Notification testing states
  const [isDispatchingTest, setIsDispatchingTest] = useState(false);
  const [alertFeedbackMsg, setAlertFeedbackMsg] = useState<string | null>(null);

  // Haptics toggle state
  const [hapticsEnabled, setHapticsEnabled] = useState(haptics.isEnabled());

  // Filter for avatar list
  const [avatarFilter, setAvatarFilter] = useState<'all' | 'fauna' | 'sacred'>('all');

  useEffect(() => {
    setSelectedAvatarId(state.avatarId || 'oso_jukumari');
  }, [state.avatarId]);

  const currentAvatar = getAvatarById(selectedAvatarId);

  const handleSelectAvatar = (id: string) => {
    haptics.trigger('selection');
    setSelectedAvatarId(id);
  };

  const handleViewModeChange = (mode: AvatarDisplayMode) => {
    haptics.trigger('selection');
    setAvatarViewMode(mode);
    try {
      localStorage.setItem('nutriandina_avatar_view_mode', mode);
    } catch {
      // ignore
    }
  };

  const handleConfirmAvatar = () => {
    haptics.trigger('success');
    setPlayerAvatar(selectedAvatarId);
    try {
      localStorage.setItem('nutriandina_avatar_view_mode', avatarViewMode);
    } catch {
      // ignore
    }
    setAvatarSaveFeedback(true);
    setTimeout(() => setAvatarSaveFeedback(false), 2200);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerNameInput.trim()) return;
    haptics.trigger('success');
    updatePlayerProfile(
      playerNameInput.trim(),
      playerCityInput.trim(),
      Number(playerAltitudeInput) || 3640,
      selectedAvatarId
    );
    setProfileSaveFeedback(true);
    setTimeout(() => setProfileSaveFeedback(false), 2000);
  };

  const handleSelectCity = (c: typeof BOLIVIAN_CITIES[0]) => {
    haptics.trigger('selection');
    setPlayerCityInput(c.name);
    setPlayerAltitudeInput(c.altitude);
  };

  const handleToggleHaptics = () => {
    const newState = haptics.toggle();
    setHapticsEnabled(newState);
  };

  const handleTestGoalPush = async () => {
    setIsDispatchingTest(true);
    try {
      await triggerDailyNutritionGoalReminder();
      setAlertFeedbackMsg('¡Recordatorio push enviado mediante el Service Worker!');
    } catch {
      setAlertFeedbackMsg('Aviso registrado en pantalla.');
    } finally {
      setIsDispatchingTest(false);
      setTimeout(() => setAlertFeedbackMsg(null), 3500);
    }
  };

  const handleTestHydration = async () => {
    setIsDispatchingTest(true);
    try {
      await triggerAltitudeHydrationReminder();
      setAlertFeedbackMsg('¡Alerta de hidratación en altura enviada!');
    } catch {
      setAlertFeedbackMsg('Alerta despachada en pantalla.');
    } finally {
      setIsDispatchingTest(false);
      setTimeout(() => setAlertFeedbackMsg(null), 3500);
    }
  };

  // Filtered avatars
  const filteredAvatars = ANDEAN_AVATARS.filter((av) => {
    if (avatarFilter === 'fauna') {
      return (
        av.id === 'oso_jukumari' ||
        av.id === 'loro_paraba' ||
        av.id === 'capibara' ||
        av.id === 'mono_yungas' ||
        av.id === 'condor_mallku' ||
        av.id === 'puma_sacred' ||
        av.id === 'llama_vicuna'
      );
    }
    if (avatarFilter === 'sacred') {
      return (
        av.id === 'inti_sun' ||
        av.id === 'amauta_chasqui' ||
        av.id === 'chakana_cross' ||
        av.id === 'pachamama_earth' ||
        av.id === 'kantuta_flower'
      );
    }
    return true;
  });

  return (
    <div className="w-full space-y-4 pb-8 antialiased">
      {/* ============================================================= */}
      {/* 1. SCREEN HEADER WITH HIGH CONTRAST BADGE                     */}
      {/* ============================================================= */}
      <div className="rounded-3xl bg-gradient-to-b from-[#1c1612] to-[#120e0b] border-2 border-amber-500/40 p-4 sm:p-5 shadow-xl relative overflow-hidden">
        {/* Subtle Aguayo accent ribbon */}
        <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />

        <div className="flex items-start justify-between gap-3 pt-1">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/30 to-rose-600/30 border border-amber-400/60 text-amber-300 flex items-center justify-center shadow-lg shadow-amber-950/50 shrink-0">
              <Sliders className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-stone-100 font-serif tracking-tight">
                  Pantalla de Configuración
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Ajustes
                </span>
              </div>
              <p className="text-xs text-stone-300 mt-0.5">
                Personaliza tu avatar andino (cabeza o cuerpo completo) y preferencias del sistema.
              </p>
            </div>
          </div>
        </div>

        {/* Quick status pill bar */}
        <div className="mt-3 pt-3 border-t border-[#2e231b] flex flex-wrap items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#0a0705] border border-amber-500/30 text-amber-300 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentAvatar.name}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#0a0705] border border-stone-800 text-stone-300">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>{state.playerCity} ({state.playerAltitudeMeters}m)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#0a0705] border border-stone-800 text-stone-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Nv. {state.level} ({state.xp} XP)</span>
          </span>
        </div>
      </div>

      {/* ============================================================= */}
      {/* 2. SECTION NAVIGATION TABS (HIGH CONTRAST & RESPONSIVE)      */}
      {/* ============================================================= */}
      <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#120e0b] border border-[#2b221a] shadow-inner">
        <button
          type="button"
          id="tab-btn-avatar"
          onClick={() => {
            haptics.trigger('selection');
            setActiveSection('avatar');
          }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition cursor-pointer min-h-[44px] ${
            activeSection === 'avatar'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black ring-1 ring-amber-300'
              : 'text-stone-300 hover:text-amber-200 hover:bg-[#1a1410]'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" />
          <span className="truncate">Avatar</span>
        </button>

        <button
          type="button"
          id="tab-btn-profile"
          onClick={() => {
            haptics.trigger('selection');
            setActiveSection('profile');
          }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition cursor-pointer min-h-[44px] ${
            activeSection === 'profile'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black ring-1 ring-amber-300'
              : 'text-stone-300 hover:text-amber-200 hover:bg-[#1a1410]'
          }`}
        >
          <User className="w-4 h-4 shrink-0" />
          <span className="truncate">Perfil</span>
        </button>

        <button
          type="button"
          id="tab-btn-notifications"
          onClick={() => {
            haptics.trigger('selection');
            setActiveSection('notifications');
          }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition cursor-pointer min-h-[44px] ${
            activeSection === 'notifications'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black ring-1 ring-amber-300'
              : 'text-stone-300 hover:text-amber-200 hover:bg-[#1a1410]'
          }`}
        >
          <Bell className="w-4 h-4 shrink-0" />
          <span className="truncate">Alertas</span>
        </button>

        <button
          type="button"
          id="tab-btn-theme"
          onClick={() => {
            haptics.trigger('selection');
            setActiveSection('theme');
          }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition cursor-pointer min-h-[44px] ${
            activeSection === 'theme'
              ? 'bg-amber-500 text-stone-950 shadow-md font-black ring-1 ring-amber-300'
              : 'text-stone-300 hover:text-amber-200 hover:bg-[#1a1410]'
          }`}
        >
          <Palette className="w-4 h-4 shrink-0" />
          <span className="truncate">Tema</span>
        </button>
      </div>

      {/* ============================================================= */}
      {/* 3. CORE SECTION 1: SELECCIÓN DE AVATAR (CABEZA O CUERPO)      */}
      {/* ============================================================= */}
      {activeSection === 'avatar' && (
        <div className="space-y-4 animate-in fade-in-50 duration-200">
          {/* A. Selector de Modo de Visualización (Cabeza vs Cuerpo Completo) */}
          <div className="rounded-2xl bg-[#140f0c] border border-[#2d221a] p-3.5 space-y-2.5 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-black text-stone-100 uppercase tracking-wider">
                  Modo de Visualización
                </span>
              </div>
              <span className="text-[10px] text-amber-300 font-mono font-bold">
                Alto Contraste
              </span>
            </div>

            <p className="text-[11px] text-stone-300 leading-snug">
              Elige cómo deseas visualizar a tu guardián andino en la interfaz: enfocado en la
              cabeza/rostro con chullo tradicional o luciendo el atuendo de cuerpo completo.
            </p>

            {/* Segmented Control Buttons (High Contrast & Minimum 44px Touch Target) */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#090706] border border-[#2c221a]">
              <button
                type="button"
                id="avatar-mode-face-btn"
                onClick={() => handleViewModeChange('face')}
                className={`py-2 px-2 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px] ${
                  avatarViewMode === 'face'
                    ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                    : 'text-stone-300 hover:text-white hover:bg-[#1f1712]'
                }`}
              >
                <span>👤</span>
                <span className="truncate">Solo Rostro</span>
              </button>

              <button
                type="button"
                id="avatar-mode-body-btn"
                onClick={() => handleViewModeChange('body')}
                className={`py-2 px-2 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px] ${
                  avatarViewMode === 'body'
                    ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                    : 'text-stone-300 hover:text-white hover:bg-[#1f1712]'
                }`}
              >
                <span>🧍</span>
                <span className="truncate">Cuerpo Entero</span>
              </button>

              <button
                type="button"
                id="avatar-mode-both-btn"
                onClick={() => handleViewModeChange('both')}
                className={`py-2 px-2 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px] ${
                  avatarViewMode === 'both'
                    ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                    : 'text-stone-300 hover:text-white hover:bg-[#1f1712]'
                }`}
              >
                <span>⚡</span>
                <span className="truncate">Ambos</span>
              </button>
            </div>
          </div>

          {/* B. High Contrast Showcase Stage (Pedestal & Luminous Backdrop) */}
          <div className="relative rounded-3xl bg-gradient-to-b from-[#241a14] via-[#140e0b] to-[#0a0705] border-2 border-amber-500/60 p-4 sm:p-6 shadow-[0_0_40px_rgba(245,158,11,0.22)] overflow-hidden flex flex-col items-center justify-center min-h-[260px]">
            {/* Ambient Radial Golden Aura for high contrast visual separation */}
            <div className="absolute inset-0 bg-radial from-amber-500/25 via-orange-600/10 to-transparent pointer-events-none" />

            {/* Mode Tag */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
              <span className="px-2.5 py-1 rounded-lg bg-stone-950/95 border border-amber-400/80 text-amber-300 text-[10px] font-black uppercase tracking-wider backdrop-blur-md shadow-md">
                {avatarViewMode === 'face'
                  ? '👁️ Vista: Cabeza / Rostro'
                  : avatarViewMode === 'body'
                  ? '🧍 Vista: Cuerpo Entero'
                  : '⚡ Vista: Rostro & Cuerpo'}
              </span>
            </div>

            {/* Altitude & Biome Tag */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
              <span className="px-2.5 py-1 rounded-lg bg-stone-950/95 border border-stone-700 text-stone-200 text-[10px] font-mono font-bold backdrop-blur-md">
                {currentAvatar.nativeTitle.split('/')[0].trim()}
              </span>
            </div>

            {/* Active Avatar Figure Rendering */}
            <div className="w-full flex items-center justify-center py-4 relative z-10 min-h-[160px]">
              {/* VIEW 1: SOLO EL ROSTRO (HEAD / FACE IN HIGH CONTRAST) */}
              {avatarViewMode === 'face' && (
                <div className="flex flex-col items-center animate-in zoom-in-95 duration-200">
                  <div className="relative p-2 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-300 shadow-2xl shadow-amber-500/40">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[#0d0a08] border-3 border-white shadow-inner flex items-center justify-center">
                      <img
                        src={currentAvatar.imageUrl}
                        alt={currentAvatar.name}
                        className="w-full h-full object-cover scale-110 drop-shadow-md"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* High-contrast halo accent ring */}
                    <div className="absolute -inset-1.5 rounded-full border border-amber-400/60 pointer-events-none" />
                  </div>
                  <span className="text-[11px] text-amber-200 font-mono mt-3 font-bold px-3 py-0.5 rounded-full bg-stone-950/90 border border-amber-500/40">
                    Enfoque: Rasgos Faciales & Chullo Ancestral
                  </span>
                </div>
              )}

              {/* VIEW 2: CUERPO ENTERO (FULL BODY WITH TRADITIONAL ATTIRE) */}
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

              {/* VIEW 3: AMBOS LADO A LADO (SIDE-BY-SIDE FACE AND FULL BODY) */}
              {avatarViewMode === 'both' && (
                <div className="flex items-center justify-around w-full gap-2 sm:gap-4 animate-in zoom-in-95 duration-200">
                  {/* Left Column: Head / Face */}
                  <div className="flex flex-col items-center">
                    <div className="p-1.5 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 shadow-xl">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#0d0a08] border-2 border-white/80">
                        <img
                          src={currentAvatar.imageUrl}
                          alt={currentAvatar.name}
                          className="w-full h-full object-cover scale-110"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <span className="text-[10px] font-black text-amber-300 mt-2 px-2 py-0.5 rounded bg-stone-950/90 border border-amber-500/30">
                      Rostro
                    </span>
                  </div>

                  {/* Vertical Divider */}
                  <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-amber-500/60 to-transparent" />

                  {/* Right Column: Full Body */}
                  <div className="flex flex-col items-center">
                    <AndeanFullBodyAvatar
                      avatarId={selectedAvatarId}
                      size="sm"
                      animated={true}
                      showPedestal={true}
                      showShadow={true}
                      highContrast={true}
                    />
                    <span className="text-[10px] font-black text-amber-300 mt-2 px-2 py-0.5 rounded bg-stone-950/90 border border-amber-500/30">
                      Cuerpo
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Selected Avatar Info Callout */}
            <div className="w-full mt-2 pt-3 border-t border-[#3b2d23] text-center space-y-1.5 relative z-10">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <h2 className="text-base font-black text-white font-serif tracking-tight">
                  {currentAvatar.name}
                </h2>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-300 border border-amber-400/60 shadow-xs">
                  {currentAvatar.archetype}
                </span>
              </div>

              <p className="text-xs text-stone-200 leading-relaxed max-w-md mx-auto">
                {currentAvatar.description}
              </p>

              <div className="flex items-center justify-center gap-2 pt-1 text-[10.5px] text-amber-300/90 font-medium">
                <span>🌾 {currentAvatar.geneticSignificance.split('.')[0]}.</span>
              </div>

              {/* Confirm / Save Avatar Button (High-Contrast, ≥44px Target) */}
              <div className="pt-2">
                <button
                  type="button"
                  id="confirm-avatar-selection-btn"
                  onClick={handleConfirmAvatar}
                  className={`w-full py-3 px-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-xl cursor-pointer active:scale-98 min-h-[48px] ${
                    selectedAvatarId === state.avatarId
                      ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white border border-emerald-400/60 ring-2 ring-emerald-500/30'
                      : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 border border-amber-300 hover:brightness-110'
                  }`}
                >
                  {avatarSaveFeedback ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-white animate-bounce" />
                      <span className="text-white">¡Avatar Guardado y Confirmado!</span>
                    </>
                  ) : selectedAvatarId === state.avatarId ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Avatar Activo en tu Perfil</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Guardar & Seleccionar este Guardián</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* C. Grid of Predefined Avatar Options */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-black text-stone-100 uppercase tracking-wider">
                  Selector de Opciones Predefinidas
                </span>
              </div>

              {/* Filter pills */}
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[#090706] border border-[#2b221a]">
                <button
                  type="button"
                  onClick={() => setAvatarFilter('all')}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                    avatarFilter === 'all'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Todos ({ANDEAN_AVATARS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setAvatarFilter('fauna')}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                    avatarFilter === 'fauna'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Fauna Andina
                </button>
                <button
                  type="button"
                  onClick={() => setAvatarFilter('sacred')}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                    avatarFilter === 'sacred'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Sagrados
                </button>
              </div>
            </div>

            {/* Grid of Avatars (Mobile Responsive: 1 column on extra small, 2 columns on mobile/tablet) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredAvatars.map((av) => {
                const isSelected = selectedAvatarId === av.id;
                const isCurrentActive = state.avatarId === av.id;

                return (
                  <button
                    key={av.id}
                    type="button"
                    id={`avatar-option-${av.id}`}
                    onClick={() => handleSelectAvatar(av.id)}
                    className={`relative rounded-2xl p-3 text-left border-2 transition-all duration-200 flex items-center gap-3 overflow-hidden cursor-pointer min-h-[72px] ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#2c1d14] to-[#1a120e] border-amber-400 ring-2 ring-amber-400/50 shadow-lg shadow-amber-950/60'
                        : 'bg-[#140f0c] border-[#292019] hover:border-[#423328] hover:bg-[#1b1410]'
                    }`}
                  >
                    {/* Active Selection Checkmark Badge */}
                    {isSelected && (
                      <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-stone-950 shadow-md z-10">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}

                    {/* Active Profile Tag */}
                    {isCurrentActive && !isSelected && (
                      <span className="absolute top-2 right-2 text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        En Uso
                      </span>
                    )}

                    {/* Predefined Avatar Head Thumbnail */}
                    <div
                      className={`rounded-full bg-gradient-to-tr ${av.accentBorder} p-[2.5px] shrink-0 shadow-md`}
                    >
                      <img
                        src={av.imageUrl}
                        alt={av.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover bg-[#0d0a09] block"
                      />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1 pr-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3
                          className={`text-xs font-black truncate ${
                            isSelected ? 'text-amber-300' : 'text-stone-100'
                          }`}
                        >
                          {av.name}
                        </h3>
                      </div>
                      <p className="text-[10px] text-stone-400 truncate mt-0.5">
                        {av.archetype}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-stone-950 text-stone-300 border border-stone-800">
                          {av.nativeTitle.split('/')[0].trim()}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* 4. CORE SECTION 2: PERFIL & ALTITUD BOLIVIANA                 */}
      {/* ============================================================= */}
      {activeSection === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="rounded-2xl bg-[#140f0c] border border-[#2d221a] p-4 space-y-4 animate-in fade-in-50 duration-200"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-[#292019]">
            <User className="w-4 h-4 text-rose-400" />
            <h2 className="text-xs font-black text-stone-100 uppercase tracking-wider">
              Identidad del Explorador & Altitud
            </h2>
          </div>

          {/* Player Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-200 block">
              Nombre de Explorador / Chasqui
            </label>
            <input
              type="text"
              value={playerNameInput}
              onChange={(e) => setPlayerNameInput(e.target.value)}
              placeholder="Ej. Kori Mallku"
              maxLength={26}
              className="w-full px-3 py-2.5 rounded-xl bg-[#090706] border border-[#2e231b] text-stone-100 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50"
            />
          </div>

          {/* Bolivian Cities Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-200 flex items-center justify-between">
              <span>Ciudad y Piso Ecológico en Bolivia</span>
              <span className="text-[10px] text-amber-400 font-mono">
                {playerAltitudeInput} msnm
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {BOLIVIAN_CITIES.map((c) => {
                const isSelected = playerCityInput === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => handleSelectCity(c)}
                    className={`p-2 rounded-xl text-left border text-xs transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-sm'
                        : 'bg-[#090706] border-[#261e18] text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <div className="font-bold truncate">{c.name}</div>
                    <div className="text-[10px] text-stone-400 font-mono">
                      {c.altitude}m • {c.region}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Altitude Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-200 flex items-center gap-1.5">
              <Mountain className="w-3.5 h-3.5 text-amber-400" />
              <span>Altitud Personalizada (Metros sobre el nivel del mar)</span>
            </label>
            <input
              type="number"
              min={0}
              max={6500}
              value={playerAltitudeInput}
              onChange={(e) => setPlayerAltitudeInput(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl bg-[#090706] border border-[#2e231b] text-stone-100 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50"
            />
          </div>

          {/* Submit Profile */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 via-amber-600 to-rose-700 text-white text-xs font-black uppercase tracking-wider shadow-lg hover:brightness-110 transition active:scale-98 cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
          >
            {profileSaveFeedback ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>¡Perfil Guardado!</span>
              </>
            ) : (
              <>
                <User className="w-4 h-4" />
                <span>Guardar Perfil & Altitud</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* ============================================================= */}
      {/* 5. CORE SECTION 3: ALERTAS & RECORDATORIOS DIARIOS            */}
      {/* ============================================================= */}
      {activeSection === 'notifications' && (
        <div className="rounded-2xl bg-[#140f0c] border border-[#2d221a] p-4 space-y-4 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#292019]">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-400" />
              <h2 className="text-xs font-black text-stone-100 uppercase tracking-wider">
                Recordatorios Diarios & Push
              </h2>
            </div>
            <button
              type="button"
              onClick={() => toggleNotifications(!state.notificationsEnabled)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer min-h-[36px] ${
                state.notificationsEnabled
                  ? 'bg-emerald-500 text-stone-950 font-black'
                  : 'bg-stone-800 text-stone-400'
              }`}
            >
              {state.notificationsEnabled ? 'Activadas' : 'Desactivadas'}
            </button>
          </div>

          {/* Feedback alert */}
          {alertFeedbackMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in slide-in-from-top-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{alertFeedbackMsg}</span>
            </div>
          )}

          {/* Schedule Hour */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-200 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Hora del Recordatorio Diario de Superalimentos</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[8, 12, 16, 20].map((hour) => {
                const isSelected = state.notificationReminderHour === hour;
                return (
                  <button
                    key={hour}
                    type="button"
                    onClick={() => {
                      haptics.trigger('selection');
                      setNotificationReminderHour(hour);
                    }}
                    className={`py-2 px-1 rounded-xl text-xs font-bold border transition cursor-pointer text-center min-h-[44px] flex items-center justify-center ${
                      isSelected
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-black shadow-md'
                        : 'bg-[#090706] border-[#281f18] text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    {hour}:00
                  </button>
                );
              })}
            </div>
          </div>

          {/* Haptic feedback switch */}
          <div className="pt-2 border-t border-[#292019] flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-stone-100 flex items-center gap-1.5">
                {hapticsEnabled ? (
                  <Vibrate className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <VibrateOff className="w-3.5 h-3.5 text-stone-500" />
                )}
                <span>Respuesta Háptica (Vibración)</span>
              </div>
              <p className="text-[10px] text-stone-400 mt-0.5">
                Vibración táctil al desbloquear ingredientes y confirmar selecciones.
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleHaptics}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer min-h-[36px] ${
                hapticsEnabled
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-stone-800 text-stone-400 border border-stone-700'
              }`}
            >
              {hapticsEnabled ? 'Activa' : 'Pausada'}
            </button>
          </div>

          {/* Test notifications buttons */}
          <div className="pt-2 border-t border-[#292019] space-y-2">
            <span className="text-[11px] font-bold text-stone-300 block">
              Pruebas en Vivo del Service Worker
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleTestGoalPush}
                disabled={isDispatchingTest}
                className="py-2.5 px-3 rounded-xl bg-[#1f1712] border border-amber-500/40 text-amber-300 hover:bg-[#2a1f18] text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Probar Meta Diaria</span>
              </button>
              <button
                type="button"
                onClick={handleTestHydration}
                disabled={isDispatchingTest}
                className="py-2.5 px-3 rounded-xl bg-[#121a1f] border border-cyan-500/40 text-cyan-300 hover:bg-[#18232a] text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>Probar Hidratación</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* 6. CORE SECTION 4: ESTÉTICA & TEMA ANDINO                      */}
      {/* ============================================================= */}
      {activeSection === 'theme' && (
        <div className="rounded-2xl bg-[#140f0c] border border-[#2d221a] p-4 space-y-4 animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-2 pb-2 border-b border-[#292019]">
            <Palette className="w-4 h-4 text-cyan-400" />
            <h2 className="text-xs font-black text-stone-100 uppercase tracking-wider">
              Diseño Visual & Aguayo Ancestral
            </h2>
          </div>

          <p className="text-xs text-stone-300 leading-snug">
            Selecciona el estilo visual de NutriAndina. Puedes activar la textura textil de aguayo
            boliviano o sincronizarlo con el horario solar andino.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* 1. Estándar */}
            <button
              type="button"
              onClick={() => {
                haptics.trigger('selection');
                setThemeSetting('standard');
              }}
              className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between min-h-[85px] ${
                themeSetting === 'standard'
                  ? 'bg-gradient-to-b from-[#241a14] to-[#140e0b] border-amber-400 ring-2 ring-amber-400/30'
                  : 'bg-[#090706] border-[#281f18] hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-stone-100">Estándar</span>
                {themeSetting === 'standard' && <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />}
              </div>
              <p className="text-[10px] text-stone-400 mt-1">
                Fondo obsidiana limpio y sobrio con acentos dorados.
              </p>
            </button>

            {/* 2. Textil Aguayo */}
            <button
              type="button"
              onClick={() => {
                haptics.trigger('selection');
                setThemeSetting('textile');
              }}
              className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between min-h-[85px] ${
                themeSetting === 'textile'
                  ? 'bg-gradient-to-b from-[#241a14] to-[#140e0b] border-rose-500 ring-2 ring-rose-500/30'
                  : 'bg-[#090706] border-[#281f18] hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-rose-300">Aguayo Textil</span>
                {themeSetting === 'textile' && <Check className="w-3.5 h-3.5 text-rose-400 stroke-[3]" />}
              </div>
              <p className="text-[10px] text-stone-400 mt-1">
                Tramas tejidas ancestrales y ribetes multicolores andinos.
              </p>
            </button>

            {/* 3. Auto Solar */}
            <button
              type="button"
              onClick={() => {
                haptics.trigger('selection');
                setThemeSetting('auto');
              }}
              className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between min-h-[85px] ${
                themeSetting === 'auto'
                  ? 'bg-gradient-to-b from-[#241a14] to-[#140e0b] border-cyan-400 ring-2 ring-cyan-400/30'
                  : 'bg-[#090706] border-[#281f18] hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-cyan-300">Horario Solar</span>
                {themeSetting === 'auto' && <Check className="w-3.5 h-3.5 text-cyan-400 stroke-[3]" />}
              </div>
              <p className="text-[10px] text-stone-400 mt-1">
                Sincronizado con el sol de La Paz (06:00 a 18:00 BOT).
              </p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
