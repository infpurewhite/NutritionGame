import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mountain,
  Layers,
  UtensilsCrossed,
  Award,
  MoreHorizontal,
  Compass,
  Users,
  BookOpen,
  BookmarkCheck,
  X,
  Target,
  Sparkles,
  Vibrate,
  VibrateOff,
  Settings,
  Sliders,
} from 'lucide-react';
import { ActiveTab } from './Navbar';
import { useNutritionGame } from '../context/NutritionGameContext';
import { haptics } from '../utils/haptics';
import { SettingsModal, SettingsTab } from './SettingsModal';
import { AndeanAvatarBadge } from './AndeanAvatarBadge';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const { state, offlineSuperfoodIds } = useNutritionGame();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [hapticsEnabled, setHapticsEnabled] = useState(haptics.isEnabled());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('avatar');

  const handleTabClick = (tab: ActiveTab) => {
    haptics.trigger('selection');
    setActiveTab(tab);
    setIsMoreMenuOpen(false);
  };

  const toggleHaptics = () => {
    const newState = haptics.toggle();
    setHapticsEnabled(newState);
  };

  const primaryTabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'exploration', label: 'Aventura', icon: Mountain },
    { id: 'pantry', label: 'Alacena', icon: Layers },
    { id: 'kitchen', label: 'Cocina', icon: UtensilsCrossed },
    { id: 'challenges', label: 'Desafíos', icon: Award },
  ];

  const secondaryTabs: {
    id: ActiveTab;
    label: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
  }[] = [
    {
      id: 'map',
      label: 'Mapa de Superalimentos',
      description: 'Cartografía biocultural de Bolivia',
      icon: Compass,
      badge: '20 superalimentos',
    },
    {
      id: 'community',
      label: 'Comunidad & Recetas',
      description: 'Comparte e intercambia platos andinos',
      icon: Users,
    },
    {
      id: 'guides',
      label: 'Guías & Bioquímica',
      description: 'Almidón resistente, biodisponibilidad y fitatos',
      icon: BookOpen,
    },
    {
      id: 'library',
      label: 'Biblioteca Offline',
      description: 'Fichas descargadas para uso en campo',
      icon: BookmarkCheck,
      badge: `${offlineSuperfoodIds.length}/20 offline`,
    },
    {
      id: 'settings',
      label: 'Ajustes & Configuración',
      description: 'Selector de avatar andino, modo y preferencias',
      icon: Settings,
      badge: 'Configuración',
    },
  ];

  const isSecondaryActive = secondaryTabs.some((tab) => tab.id === activeTab);

  return (
    <>
      {/* Bottom Navigation Bar (Anchored inside the max-w-md Android-Lite container with safe-area padding) */}
      <nav
        id="mobile-bottom-navigation"
        aria-label="Navegación principal"
        className="w-full max-w-md mx-auto z-40 shrink-0 bg-[#120f0d]/95 backdrop-blur-xl border-t border-[#2e2621] shadow-2xl pb-[env(safe-area-inset-bottom,0.75rem)]"
      >
        <div className="flex items-center justify-around px-1 pt-1 h-14">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                type="button"
                id={`mobile-nav-btn-${tab.id}`}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleTabClick(tab.id)}
                className={`relative flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-xl transition-colors cursor-pointer touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400 focus:outline-none ${
                  isActive
                    ? 'text-amber-300 font-bold'
                    : 'text-stone-400 hover:text-stone-200 font-medium'
                }`}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Ir a ${tab.label}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active-pill"
                    className="absolute inset-0 bg-amber-500/15 rounded-xl border border-amber-500/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5">
                  <Icon
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'scale-110 text-amber-400' : 'text-stone-400'
                    }`}
                  />
                  <span className="text-[10px] tracking-tight leading-none">
                    {tab.label}
                  </span>
                </div>
              </motion.button>
            );
          })}

          {/* More Menu Trigger Button */}
          <motion.button
            type="button"
            id="mobile-nav-btn-more"
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              haptics.trigger('light');
              setIsMoreMenuOpen((prev) => !prev);
            }}
            className={`relative flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-xl transition-colors cursor-pointer touch-manipulation focus-visible:ring-2 focus-visible:ring-amber-400 focus:outline-none ${
              isSecondaryActive || isMoreMenuOpen
                ? 'text-amber-300 font-bold'
                : 'text-stone-400 hover:text-stone-200 font-medium'
            }`}
            aria-expanded={isMoreMenuOpen}
            aria-label="Ver más módulos de NutriAndina"
          >
            {(isSecondaryActive || isMoreMenuOpen) && (
              <div className="absolute inset-0 bg-amber-500/15 rounded-xl border border-amber-500/30" />
            )}
            <div className="relative z-10 flex flex-col items-center gap-0.5">
              <MoreHorizontal
                className={`w-5 h-5 transition-transform ${
                  isSecondaryActive || isMoreMenuOpen ? 'scale-110 text-amber-400' : 'text-stone-400'
                }`}
              />
              <span className="text-[10px] tracking-tight leading-none">
                {isSecondaryActive ? 'Módulo' : 'Más'}
              </span>
            </div>
          </motion.button>
        </div>
      </nav>

      {/* Accessible Bottom Sheet for Secondary Navigation Modules */}
      <AnimatePresence>
        {isMoreMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMoreMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Bottom Sheet Drawer (Aligned with the max-w-md Android container) */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed bottom-0 inset-x-0 w-full max-w-md mx-auto z-50 bg-[#16120f] border-t border-x border-amber-500/40 rounded-t-3xl p-4 pb-[env(safe-area-inset-bottom,1rem)] space-y-3.5 shadow-2xl max-h-[85dvh] overflow-y-auto overscroll-contain no-scrollbar"
              role="dialog"
              aria-label="Menú de módulos adicionales"
            >
              {/* Drag Handle Indicator */}
              <div className="w-12 h-1.5 bg-stone-700 rounded-full mx-auto mb-1" />

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-amber-300 font-serif flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Módulos de NutriAndina</span>
                  </h3>
                  <p className="text-[11px] text-stone-400">
                    Explora toda la ciencia y sabiduría biocultural
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="p-2 rounded-xl bg-stone-900 text-stone-400 hover:text-stone-100 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Cerrar menú adicional"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid of Secondary Modules (includes Ajustes & Configuración tab) */}
              <div className="grid grid-cols-1 gap-2.5">
                {secondaryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTabClick(tab.id)}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition cursor-pointer min-h-[52px] touch-manipulation ${
                        isActive
                          ? 'bg-amber-500/15 border-amber-500/60 text-amber-200'
                          : 'bg-[#1e1814] border-[#2e2621] text-stone-200 hover:bg-[#28201a]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-xl ${
                            isActive ? 'bg-amber-500/30 text-amber-300' : 'bg-stone-900 text-amber-400'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold">{tab.label}</div>
                          <div className="text-[10px] text-stone-400 leading-tight">
                            {tab.description}
                          </div>
                        </div>
                      </div>

                      {tab.badge && (
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-950/60 border border-amber-700/40 px-2 py-0.5 rounded-full shrink-0">
                          {tab.badge}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Accessible Controls: Haptic Vibration Toggle */}
              {haptics.isSupported() && (
                <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between p-2">
                  <div className="flex items-center gap-2">
                    {hapticsEnabled ? (
                      <Vibrate className="w-4 h-4 text-amber-400" />
                    ) : (
                      <VibrateOff className="w-4 h-4 text-stone-500" />
                    )}
                    <div>
                      <span className="text-xs font-bold text-stone-300 block">
                        Vibración Háptica
                      </span>
                      <span className="text-[10px] text-stone-500 block">
                        Respuesta táctil en toques y logros
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={toggleHaptics}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition min-h-[44px] flex items-center justify-center cursor-pointer ${
                      hapticsEnabled
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-stone-900 text-stone-400 border border-stone-800'
                    }`}
                  >
                    {hapticsEnabled ? 'Activada' : 'Desactivada'}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Unified Settings & High-Contrast Avatar Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        initialTab={settingsTab}
      />
    </>
  );
};
