import React, { useState, useEffect, useCallback, Component, ErrorInfo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  NutritionGameProvider,
  useNutritionGame,
} from './context/NutritionGameContext';
import { Navbar, ActiveTab } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PantryView } from './components/PantryView';
import { InteractiveKitchen } from './components/InteractiveKitchen';
import { ChallengesView } from './components/ChallengesView';
import { CommunityView } from './components/CommunityView';
import { GuidesAndHistoryView } from './components/GuidesAndHistoryView';
import { OfflineLibraryView } from './components/OfflineLibraryView';
import { ExplorationErrorBoundary } from './components/ExplorationErrorBoundary';
import { VerticalAltitudinalPath } from './components/VerticalAltitudinalPath';
import { GameHUD } from './components/game/GameHUD';

const AndeanExplorationGame = React.lazy(() =>
  import('./components/AndeanExplorationGame').then((m) => ({
    default: m.AndeanExplorationGame,
  }))
);
import { SuperfoodMapView } from './components/SuperfoodMapView';
import { SettingsView } from './components/SettingsView';
import { BadgeModal } from './components/BadgeModal';
import { CelebrationToastDialog } from './components/CelebrationToastDialog';
import { OnboardingOverlay } from './components/OnboardingOverlay';
import { AncestralTipBanner } from './components/AncestralTipBanner';
import { ChasquiMissionsModal } from './components/ChasquiMissionsModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { InstallAppBanner } from './components/InstallAppBanner';
import { X, Sparkles, RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class AppErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false, error: null };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[NutriAndina Bolivia] Error capturado en el ecosistema:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    try {
      window.history.replaceState({}, '', window.location.pathname);
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-stone-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-black text-amber-300 font-serif">
              Resguardo del Ecosistema Andino
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed">
              Ocurrió un contratiempo temporal en la navegación biocultural. Tu progreso de exploración, tus ingredientes y tus puntos de experiencia se mantienen intactos.
            </p>
            {this.state.error && (
              <pre className="text-[10.5px] text-stone-400 font-mono bg-stone-950 p-3 rounded-xl border border-stone-800 text-left overflow-x-auto max-h-24">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={this.handleReset}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:brightness-110 text-white text-xs font-bold shadow-lg transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Restablecer Navegación</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('exploration');
  const [selectedRecipeForKitchen, setSelectedRecipeForKitchen] = useState<string | undefined>(undefined);
  const [selectedIngredientForPantry, setSelectedIngredientForPantry] = useState<string | undefined>(undefined);
  const [targetSectorForAdventure, setTargetSectorForAdventure] = useState<string | null>(null);

  const {
    state,
    allRecipes,
    recentBadgeUnlocked,
    clearRecentBadge,
    recentCelebration,
    clearCelebration,
    inAppNotifications,
    clearNotification,
    isOnboardingOpen,
    completeOnboarding,
    isChasquiQuestsOpen,
    setIsChasquiQuestsOpen,
    resolvedTheme,
  } = useNutritionGame();

  // Centralized tab change handler that synchronizes browser history without reloads
  const handleTabChange = useCallback((tab: ActiveTab) => {
    setActiveTab(tab);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('tab') !== tab) {
        url.searchParams.set('tab', tab);
        window.history.pushState({ tab }, '', url.toString());
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync tab navigation with URL query params and Service Worker push notification click events
  useEffect(() => {
    const handleUrlTab = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      if (
        tab === 'exploration' ||
        tab === 'pantry' ||
        tab === 'map' ||
        tab === 'kitchen' ||
        tab === 'challenges' ||
        tab === 'community' ||
        tab === 'guides' ||
        tab === 'library' ||
        tab === 'settings'
      ) {
        setActiveTab(tab as ActiveTab);
      } else if (tab === 'recipes') {
        setActiveTab('kitchen');
      } else if (tab === 'avatar' || tab === 'config') {
        setActiveTab('settings');
      }

      const recipeParam = params.get('recipe');
      if (recipeParam) {
        setSelectedRecipeForKitchen(recipeParam);
      }
    };

    handleUrlTab();
    window.addEventListener('popstate', handleUrlTab);

    // Listen for Service Worker notification actions
    let swHandler: ((e: MessageEvent) => void) | null = null;
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      swHandler = (e: MessageEvent) => {
        if (e.data?.type === 'NOTIFICATION_ACTION_CLICK') {
          if (e.data.action === 'open_pantry' || e.data.targetPath?.includes('pantry')) {
            handleTabChange('pantry');
          } else if (e.data.action === 'open_recipes' || e.data.targetPath?.includes('recipes')) {
            handleTabChange('kitchen');
          }
        }
      };
      navigator.serviceWorker.addEventListener('message', swHandler);
    }

    return () => {
      window.removeEventListener('popstate', handleUrlTab);
      if (swHandler && 'serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', swHandler);
      }
    };
  }, [handleTabChange]);

  // Resolves the recipe that utilizes the selected ingredient to provide instant context in Interactive Kitchen
  const handleSelectIngredientForCooking = useCallback(
    (ingredientId: string) => {
      const matchingRecipe = allRecipes.find((r) =>
        r.requiredIngredients?.some((req) => req.ingredientId === ingredientId)
      );
      if (matchingRecipe) {
        setSelectedRecipeForKitchen(matchingRecipe.id);
      }
      handleTabChange('kitchen');
    },
    [allRecipes, handleTabChange]
  );

  const notificationsList = inAppNotifications || [];

  return (
    <div className="w-full h-[100dvh] bg-[#080605] text-stone-100 flex justify-center overflow-hidden select-none font-sans antialiased">
      <div
        id="app-container"
        className={`h-[100dvh] w-full max-w-md mx-auto relative overflow-hidden flex flex-col select-none border-x border-stone-800/60 shadow-[0_0_50px_rgba(0,0,0,0.85)] ${
          resolvedTheme === 'textile' ? 'theme-andean-textile aguayo-weave-bg' : 'theme-standard'
        } bg-[#0c0908] text-stone-100 transition-colors duration-500`}
      >
        {/* Top Navbar (with hardware safe-area top padding) */}
        <Navbar activeTab={activeTab} setActiveTab={handleTabChange} />

        {/* Floating In-App Notifications Toasts */}
        {notificationsList.length > 0 && (
          <div className="absolute top-16 left-0 right-0 z-50 flex flex-col gap-2 px-3 w-full pointer-events-none">
            {notificationsList.slice(0, 2).map((notif) => (
              <div
                key={notif.id}
                className="pointer-events-auto rounded-2xl bg-stone-900/95 border border-amber-500/40 p-3 shadow-2xl backdrop-blur-md flex items-start gap-2.5 animate-in slide-in-from-top-2 duration-300"
              >
                <div className="p-1.5 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-100">{notif.title}</span>
                    <span className="text-[9.5px] text-stone-500">{notif.timestamp}</span>
                  </div>
                  <p className="text-stone-300 text-[10.5px] mt-0.5 leading-snug">
                    {notif.body}
                  </p>
                </div>
                <button
                  onClick={() => clearNotification(notif.id)}
                  className="text-stone-500 hover:text-stone-200 p-1 cursor-pointer"
                  aria-label="Cerrar notificación"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Isolated Scrollable Overworld & Stage Track */}
        <main
          id="app-main-content-canvas"
          className="flex-1 w-full overflow-y-auto overscroll-contain no-scrollbar px-3 pb-6 pt-2"
        >
          {/* Fluid View Mode Transitions */}
          <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-full"
          >
            {activeTab === 'exploration' && (
              <ExplorationErrorBoundary
                onResetNavigation={() => {
                  setTargetSectorForAdventure(null);
                }}
              >
                <div className="flex flex-col gap-2 w-full">
                  <GameHUD
                    currentAltitude={3640}
                    currentRegionName="Altiplano Central"
                    onOpenProfile={() => handleTabChange('settings')}
                  />
                  <React.Suspense
                    fallback={
                      <div className="flex flex-col items-center justify-center min-h-[420px] text-stone-400 gap-3 py-16">
                        <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-medium text-stone-300">
                          Cargando exploración andina...
                        </span>
                      </div>
                    }
                  >
                    <AndeanExplorationGame
                      key="andean-exploration-game"
                      targetSectorId={targetSectorForAdventure || undefined}
                      onNavigateTab={handleTabChange}
                      onSelectRecipeForKitchen={(recipeId) => {
                        if (recipeId) setSelectedRecipeForKitchen(recipeId);
                        handleTabChange('kitchen');
                      }}
                      onNavigateToPantry={(ingredientId) => {
                        setSelectedIngredientForPantry(ingredientId);
                        handleTabChange('pantry');
                      }}
                    />
                  </React.Suspense>
                </div>
              </ExplorationErrorBoundary>
            )}
            {activeTab === 'pantry' && (
              <PantryView
                initialIngredientId={selectedIngredientForPantry}
                onSelectIngredientForCooking={handleSelectIngredientForCooking}
                onNavigateToMap={() => handleTabChange('map')}
              />
            )}
            {activeTab === 'map' && (
              <SuperfoodMapView
                key="exploration-geographic-map"
                onSelectIngredientForCooking={(ingId) => {
                  setSelectedRecipeForKitchen(ingId);
                  handleTabChange('kitchen');
                }}
                onNavigateToPantry={() => handleTabChange('pantry')}
                onSwitchToSMB3Game={(_worldNum, sectorId) => {
                  if (sectorId) {
                    setTargetSectorForAdventure(sectorId);
                  }
                  handleTabChange('exploration');
                }}
                initialViewMode="map"
                hideHeroHeader={false}
              />
            )}
            {activeTab === 'kitchen' && (
              <InteractiveKitchen
                initialRecipeId={selectedRecipeForKitchen}
                onNavigateTab={handleTabChange}
              />
            )}
            {activeTab === 'challenges' && (
              <ChallengesView
                onOpenRecipe={(recipeId) => {
                  setSelectedRecipeForKitchen(recipeId);
                  handleTabChange('kitchen');
                }}
                onOpenIngredient={(ingredientId) => {
                  setSelectedIngredientForPantry(ingredientId);
                  handleTabChange('pantry');
                }}
              />
            )}
            {activeTab === 'community' && (
              <CommunityView
                onNavigateToKitchen={(recipeId) => {
                  if (recipeId) setSelectedRecipeForKitchen(recipeId);
                  handleTabChange('kitchen');
                }}
              />
            )}
            {activeTab === 'guides' && <GuidesAndHistoryView />}
            {activeTab === 'library' && <OfflineLibraryView />}
            {activeTab === 'settings' && (
              <SettingsView onNavigateTab={handleTabChange} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* In-App Install Prompt ("Android Lite" Banner) */}
      <InstallAppBanner />

      {/* Ergonomic Mobile Bottom Navigation (with hardware safe-area bottom padding) */}
      <MobileBottomNav activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* Offline Status Floating Pill */}
      <OfflineIndicator />

      {/* Celebratory Badge Unlock Modal */}
      <BadgeModal badge={recentBadgeUnlocked} onClose={clearRecentBadge} />

      {/* Celebratory Positive Reinforcement Confirmation Toast / Dialog */}
      <CelebrationToastDialog
        celebration={recentCelebration}
        onClose={clearCelebration}
        onNavigate={handleTabChange}
      />

      {/* Interactive New User Onboarding Tour Overlay */}
      <OnboardingOverlay
        isOpen={isOnboardingOpen}
        onClose={completeOnboarding}
        onNavigateTab={handleTabChange}
      />

      {/* Chasqui Daily Quests Modal (Ventana Emergente Push-Up del Mensajero Andino) */}
      <ChasquiMissionsModal
        isOpen={isChasquiQuestsOpen}
        onClose={() => setIsChasquiQuestsOpen(false)}
        onNavigateTab={handleTabChange}
      />

      {/* Consejo del Día en formato Push Up (Ventana Emergente en Capa Superior z-[100]) */}
      <AncestralTipBanner onNavigateTab={handleTabChange} />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppErrorBoundary>
      <NutritionGameProvider>
        <MainContent />
      </NutritionGameProvider>
    </AppErrorBoundary>
  );
}
