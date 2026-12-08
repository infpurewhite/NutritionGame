import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Mountain,
  Lock,
  Volume2,
  VolumeX,
  Zap,
  Compass,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import {
  useNutritionGame,
  SUPERFOOD_BADGE_MAP,
} from '../context/NutritionGameContext';
import { getAvatarById } from '../data/andeanAvatars';
import {
  BOLIVIAN_EXPLORATION_LEVELS,
  ExplorationSector,
  SectorProduct,
} from '../data/bolivianExplorationData';
import { ANDEAN_WORLDS, AndeanWorldDefinition } from '../data/andeanWorldsData';
import { VerticalNodeDef } from '../data/altitudinalSectorsData';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanIngredient, AndeanRecipe } from '../types/nutrition';
import { SMB3MapStage } from './SMB3MapStage';
import { ActiveTab } from './Navbar';
import { BiomeAtmosphere } from './game/BiomeAtmosphere';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { monetizationManager } from '../utils/monetizationManager';
import { logTelemetryEvent } from '../utils/telemetry';

const NodeDiscoveryModal = React.lazy(() =>
  import('./NodeDiscoveryModal').then((m) => ({ default: m.NodeDiscoveryModal }))
);
const SuperfoodDetailModal = React.lazy(() =>
  import('./SuperfoodDetailModal').then((m) => ({ default: m.SuperfoodDetailModal }))
);

const WORLD_COMPLETION_BADGE_MAP: Record<number, string> = {
  0: 'explorador_amazonico',
  1: 'maestro_amaranto',
  2: 'conquistador_illimani',
};

export interface AndeanExplorationGameProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectRecipeForKitchen?: ((recipeId: string) => void) | undefined;
  onNavigateToPantry?: ((ingredientId: string) => void) | undefined;
  targetSectorId?: string | undefined;
}

export const AndeanExplorationGame: React.FC<AndeanExplorationGameProps> = ({
  onNavigateTab,
  onSelectRecipeForKitchen,
  onNavigateToPantry,
  targetSectorId,
}) => {
  // Single-source-of-truth state machine backed by NutritionGameContext
  const {
    state,
    clearedNodes,
    clearNodeSuccess,
    dispatch,
    checkAndUnlockBadge,
    triggerCelebration,
  } = useNutritionGame();

  const prefersReducedMotion = useReducedMotion();

  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => retroAudio.isEnabled());

  // Active World Index (0: Tierras Bajas, 1: Valles, 2: Altiplano)
  const [activeWorldIndex, setActiveWorldIndex] = useState<number>(0);

  // Selected node inspecting discovery modal
  const [inspectedNode, setInspectedNode] = useState<{
    nodeDef: VerticalNodeDef;
    sectorData: ExplorationSector;
    product: SectorProduct;
  } | null>(null);

  // Codex detail modal for deeper botanical exploration
  const [activeCodexIngredient, setActiveCodexIngredient] = useState<AndeanIngredient | null>(null);

  // Floating retro "Camino Bloqueado" visual tooltip feedback
  const [blockedTooltip, setBlockedTooltip] = useState<{
    sectorId: string;
    nodeName: string;
  } | null>(null);

  useEffect(() => {
    if (!blockedTooltip) return;
    const timer = setTimeout(() => {
      setBlockedTooltip(null);
    }, 2500);
    return () => clearTimeout(timer);
  }, [blockedTooltip]);

  // Total discoverable nodes metric calculated dynamically across all worlds
  const totalDiscoverableCount = useMemo(
    () => ANDEAN_WORLDS.reduce((acc, world) => acc + (world.nodes?.length || 0), 0),
    []
  );

  // World 100% Completion Checks
  const isWorldCompleted = useCallback(
    (world: AndeanWorldDefinition | undefined): boolean => {
      if (!world?.nodes || world.nodes.length === 0) return false;
      return world.nodes.every((n) => Boolean(n?.sectorId && clearedNodes.includes(n.sectorId)));
    },
    [clearedNodes]
  );

  const isWorld1Completed = useMemo(
    () => isWorldCompleted(ANDEAN_WORLDS[0]),
    [isWorldCompleted]
  );

  const isWorld2Completed = useMemo(
    () => isWorldCompleted(ANDEAN_WORLDS[1]),
    [isWorldCompleted]
  );

  const isWorldUnlocked = useCallback(
    (worldIdx: number): boolean => {
      if (worldIdx === 0) return true;
      if (worldIdx === 1) return isWorld1Completed;
      if (worldIdx === 2) return isWorld1Completed && isWorld2Completed;
      return false;
    },
    [isWorld1Completed, isWorld2Completed]
  );

  // Track world unlocks for telemetry
  const previouslyUnlockedWorldsRef = useRef<Set<number>>(new Set([0]));
  useEffect(() => {
    [1, 2].forEach((idx) => {
      if (isWorldUnlocked(idx) && !previouslyUnlockedWorldsRef.current.has(idx)) {
        previouslyUnlockedWorldsRef.current.add(idx);
        const world = ANDEAN_WORLDS[idx];
        if (world) {
          logTelemetryEvent('world_unlocked', {
            worldId: world.id,
            worldName: world.name,
            worldNumber: world.worldNumber,
          });
        }
      }
    });
  }, [isWorldUnlocked]);

  /**
   * SMB3 Linear Node Progression Engine:
   * Strict path traversal rules: A node inside an unlocked world is accessible IF and ONLY IF:
   *  1. It is index 0 of World 1, OR
   *  2. It is index 0 of World N where World N-1 is 100% completed, OR
   *  3. The immediately preceding node in the world's node array is present in clearedNodes, OR
   *  4. The node itself has already been completed.
   */
  const isNodeAccessible = useCallback(
    (nodeDef: VerticalNodeDef | null | undefined, world: AndeanWorldDefinition): boolean => {
      if (!nodeDef?.sectorId) return false;

      const worldIdx = ANDEAN_WORLDS.findIndex((w) => w.id === world.id);
      if (worldIdx === -1 || !isWorldUnlocked(worldIdx)) return false;

      const nodeIndex = world.nodes.findIndex((n) => n?.sectorId === nodeDef.sectorId);
      if (nodeIndex === -1) return false;

      // Rule 4: The node itself has already been completed (re-playable)
      if (clearedNodes.includes(nodeDef.sectorId)) return true;

      // Rule 1: It is index 0 of World 1
      if (world.worldNumber === 1 && nodeIndex === 0) return true;

      // Rule 2: It is index 0 of World N where World N-1 is 100% completed
      if (nodeIndex === 0 && worldIdx > 0 && isWorldCompleted(ANDEAN_WORLDS[worldIdx - 1])) {
        return true;
      }

      // Rule 3: The immediately preceding node in the world's node array is present in clearedNodes
      if (nodeIndex > 0) {
        const prevNode = world.nodes[nodeIndex - 1];
        if (prevNode?.sectorId && clearedNodes.includes(prevNode.sectorId)) {
          return true;
        }
      }

      return false;
    },
    [clearedNodes, isWorldUnlocked, isWorldCompleted]
  );

  // Avatar marker resolution
  const currentAvatar = useMemo(() => {
    return getAvatarById(state.avatarId || 'oso_jukumari');
  }, [state.avatarId]);

  const avatarEmoji = useMemo(() => {
    const emojis: Record<string, string> = {
      oso_jukumari: '🐻',
      loro_paraba: '🦜',
      capibara: '🦫',
      vicuna_sagrada: '🦙',
      puma_andino: '🐆',
      condor_mallku: '🦅',
    };
    return emojis[currentAvatar.id] || '🐻';
  }, [currentAvatar.id]);

  // Sector Data Map lookup for rich lore
  const sectorDataMap = useMemo(() => {
    const map = new Map<string, ExplorationSector>();
    BOLIVIAN_EXPLORATION_LEVELS.forEach((level) => {
      level.sectors?.forEach((sec) => {
        if (sec?.id) map.set(sec.id, sec);
      });
    });
    return map;
  }, []);

  // Determine current active node where the avatar stands
  const currentActiveNode = useMemo(() => {
    const currentWorld = ANDEAN_WORLDS[activeWorldIndex] || ANDEAN_WORLDS[0];
    for (let i = 0; i < currentWorld.nodes.length; i++) {
      const node = currentWorld.nodes[i];
      if (node?.sectorId && !clearedNodes.includes(node.sectorId)) {
        return node;
      }
    }
    return currentWorld.nodes[currentWorld.nodes.length - 1] || currentWorld.nodes[0];
  }, [activeWorldIndex, clearedNodes]);

  const activeAvatarSectorId = currentActiveNode?.sectorId || '';

  // Handle node selection with progression gating feedback
  const handleNodeClick = useCallback(
    (nodeDef: VerticalNodeDef, world: AndeanWorldDefinition = ANDEAN_WORLDS[activeWorldIndex]) => {
      if (!nodeDef?.sectorId) return;

      const accessible = isNodeAccessible(nodeDef, world);
      if (!accessible) {
        // Suppress modal
        setInspectedNode(null);
        // Audio & haptic feedback
        retroAudio.playLockedSound();
        haptics.trigger('warning');
        // Flash retro "Camino Bloqueado" visual tooltip
        setBlockedTooltip({
          sectorId: nodeDef.sectorId,
          nodeName: nodeDef.shortName || 'Nodo bloqueado',
        });
        return;
      }

      // If accessible, clear blocked feedback & open modal
      setBlockedTooltip(null);
      retroAudio.playStepSound();
      haptics.trigger('selection');

      const sectorData =
        sectorDataMap.get(nodeDef.sectorId) ||
        BOLIVIAN_EXPLORATION_LEVELS[0].sectors[0];

      const foundProduct =
        sectorData.products?.find((p) => p.ingredientId === nodeDef.ingredientId) ||
        sectorData.products?.[0];

      const product: SectorProduct = {
        ingredientId: nodeDef.ingredientId || 'quinua_real',
        name: nodeDef.shortName || 'Superalimento Andino',
        nativeName: foundProduct?.nativeName || nodeDef.shortName || 'Autóctono',
        scientificName: foundProduct?.scientificName || 'Especie andina autóctona',
        imageEmoji: nodeDef.biomeEmoji || '🌱',
        rarity: 'Ancestral',
        pantryRewardGrams: 200,
        xpReward: 150,
        properties: foundProduct?.properties,
      };

      setInspectedNode({
        nodeDef,
        sectorData,
        product,
      });
    },
    [activeWorldIndex, isNodeAccessible, sectorDataMap]
  );

  // Handle target sector navigation (e.g. from maps or pantry)
  useEffect(() => {
    if (!targetSectorId || typeof targetSectorId !== 'string') return;
    const safeTarget = targetSectorId.trim();
    if (!safeTarget) return;

    for (let wIdx = 0; wIdx < ANDEAN_WORLDS.length; wIdx++) {
      const foundIdx = ANDEAN_WORLDS[wIdx].nodes.findIndex(
        (n) => n?.sectorId === safeTarget || n?.ingredientId === safeTarget
      );
      if (foundIdx !== -1) {
        if (isWorldUnlocked(wIdx)) {
          if (activeWorldIndex !== wIdx) {
            monetizationManager.showInterstitialAd('world_transition');
          }
          setActiveWorldIndex(wIdx);
        }
        const targetNode = ANDEAN_WORLDS[wIdx].nodes[foundIdx];
        if (targetNode) {
          handleNodeClick(targetNode, ANDEAN_WORLDS[wIdx]);
        }
        break;
      }
    }
  }, [targetSectorId, isWorldUnlocked, handleNodeClick, activeWorldIndex]);

  /**
   * Discovery & Quiz Completion Logic:
   * Dispatches atomic CLEAR_NODE_SUCCESS action into NutritionGameContext
   */
  const handleNodeCleared = (
    superfoodId: string,
    rewardedRecipe: AndeanRecipe | null,
    xpAmount: number = 150
  ) => {
    if (!superfoodId || typeof superfoodId !== 'string') return;
    const safeSuperfoodId = superfoodId.trim();
    if (!safeSuperfoodId) return;

    const sectorIdToMark = inspectedNode?.nodeDef?.sectorId || safeSuperfoodId;

    // 1. Atomic state update in context (clearedNodes, pantry, xp, level, badges, savedRecipe)
    dispatch({
      type: 'CLEAR_NODE_SUCCESS',
      payload: {
        sectorId: sectorIdToMark,
        superfoodId: safeSuperfoodId,
        rewardedRecipeId: rewardedRecipe?.id || null,
        xpAmount,
        pantryGrams: 200,
      },
    });

    // 2. Telemetry tracking for node completion
    logTelemetryEvent('node_cleared', {
      sectorId: sectorIdToMark,
      superfoodId: safeSuperfoodId,
      stars: 3,
      score: xpAmount,
    });

    // 3. Check if whole world completes with this node to award World Badge
    const activeWorld = ANDEAN_WORLDS[activeWorldIndex];
    if (activeWorld) {
      const willWorldComplete = activeWorld.nodes.every((n) =>
        Boolean(n?.sectorId && (n.sectorId === sectorIdToMark || clearedNodes.includes(n.sectorId)))
      );

      if (willWorldComplete) {
        const worldBadge = WORLD_COMPLETION_BADGE_MAP[activeWorldIndex];
        if (worldBadge) {
          checkAndUnlockBadge(worldBadge);
        }
      }
    }

    // 3. Trigger celebration modal
    triggerCelebration({
      id: `unlock_${safeSuperfoodId}_${Date.now()}`,
      title: '¡Superalimento Ancestral Desbloqueado!',
      subtitle: `Has conquistado el nodo y aprendido la sabiduría de ${inspectedNode?.nodeDef?.shortName || safeSuperfoodId}.`,
      xpReward: xpAmount,
      type: 'ingredient_unlocked',
      emoji: inspectedNode?.nodeDef?.biomeEmoji || '🌰',
      actionTab: 'kitchen',
      actionLabel: 'Ver en Cocina',
    });
  };

  const handleToggleSound = () => {
    const next = retroAudio.toggleSound();
    setSoundEnabled(next);
  };

  const handleOpenCodexForCurrent = () => {
    const ingId =
      inspectedNode?.nodeDef?.ingredientId ||
      currentActiveNode?.ingredientId ||
      'quinua_real';
    const found = BOLIVIAN_SUPERFOODS.find((i) => i.id === ingId) || BOLIVIAN_SUPERFOODS[0];
    if (found) {
      setActiveCodexIngredient(found);
      retroAudio.playStepSound();
      haptics.trigger('selection');
    }
  };

  const currentWorld = ANDEAN_WORLDS[activeWorldIndex] || ANDEAN_WORLDS[0];

  return (
    <div
      id="andean-exploration-game"
      className="relative w-full min-h-screen bg-[#080504] text-stone-100 flex flex-col font-sans select-none overflow-x-hidden pb-24"
    >
      {/* Retro Camino Bloqueado Visual Tooltip Banner */}
      <AnimatePresence>
        {blockedTooltip && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.95 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.18 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl bg-rose-950/95 border-2 border-rose-500 text-rose-100 shadow-[0_0_25px_rgba(244,63,94,0.4)] backdrop-blur-md flex items-center gap-2.5 font-mono text-xs font-bold pointer-events-none"
          >
            <AlertTriangle
              className={`w-4 h-4 text-amber-400 shrink-0 ${
                prefersReducedMotion ? '' : 'animate-bounce'
              }`}
            />
            <div>
              <span className="text-amber-300 uppercase tracking-wider mr-1.5">
                ¡Camino Bloqueado!
              </span>
              <span className="text-rose-200 font-sans font-normal text-[11px]">
                Completa el nodo inmediatamente anterior para desbloquear {blockedTooltip.nodeName}.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. STICKY OVERWORLD HUD */}
      <header className="sticky top-0 z-40 bg-[#0f0a07]/95 backdrop-blur-md border-b-2 border-stone-800/80 px-3.5 py-2.5 shadow-lg flex items-center justify-between">
        {/* World indicator & Altitude Telemetry */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/60 border border-stone-700/80 text-amber-300 font-mono text-xs font-bold shadow-inner">
            <Mountain className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentWorld.altitudeRange}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl bg-black/40 border border-stone-800 text-cyan-300 font-mono text-[11px] font-bold">
            <Zap className="w-3 h-3 text-cyan-400" />
            <span>Piso {currentWorld.worldNumber}/3</span>
          </div>

          {/* Current Avatar Node Altitude Pin */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/50 border border-stone-800 text-[11px] font-mono text-emerald-300 font-semibold shadow-inner">
            <span className="text-sm">{avatarEmoji}</span>
            <span>📍 {currentActiveNode.altitudeDisplay}</span>
            <span className="text-stone-400 font-sans">• {currentActiveNode.shortName}</span>
          </div>
        </div>

        {/* Center: Total Superfoods Discovered Metric */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#17100b] border border-amber-500/30 font-mono text-xs font-bold text-amber-400">
          <span>🌰</span>
          <span>
            {clearedNodes.length} / {totalDiscoverableCount}
          </span>
          <span className="hidden sm:inline text-[10px] text-stone-400 font-sans">
            Descubiertos
          </span>
        </div>

        {/* Action Controls: Codex Drawer, Map Switch, Sound Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenCodexForCurrent}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            title="Abrir Códice Botánico y Ficha Científica"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Códice</span>
          </button>

          <button
            onClick={() => onNavigateTab('map')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            title="Ver Cartografía Geográfica"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Mapa</span>
          </button>

          <button
            onClick={handleToggleSound}
            className="p-1.5 rounded-xl bg-[#140e0a] border border-stone-800 text-stone-400 hover:text-stone-200 transition cursor-pointer"
            aria-label={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            title={soundEnabled ? 'Efectos retro activos' : 'Audio silenciado'}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-stone-500" />
            )}
          </button>
        </div>
      </header>

      {/* 2. REGION SELECTOR TABS (Tierras Bajas -> Valles -> Altiplano) */}
      <nav
        aria-label="Selector de Pisos Ecológicos Andinos"
        className="bg-[#0b0806] border-b border-stone-800/80 px-3 py-2 z-30 sticky top-[53px]"
      >
        <div className="flex items-center gap-1.5 w-full max-w-xl md:max-w-2xl mx-auto">
          {ANDEAN_WORLDS.map((world, idx) => {
            const unlocked = isWorldUnlocked(idx);
            const isSelected = activeWorldIndex === idx;

            return (
              <button
                key={world.id}
                type="button"
                data-testid={`world-tab-${world.id}`}
                aria-disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) {
                    retroAudio.playLockedSound();
                    haptics.trigger('warning');
                    return;
                  }
                  if (activeWorldIndex !== idx) {
                    monetizationManager.showInterstitialAd('world_transition');
                  }
                  setActiveWorldIndex(idx);
                  retroAudio.playStepSound();
                  haptics.trigger('selection');
                }}
                className={`flex-1 py-2 px-2.5 rounded-2xl text-[11px] font-bold font-sans transition-all flex items-center justify-center gap-1.5 border ${
                  isSelected
                    ? `${world.palette.tabActive} cursor-pointer`
                    : !unlocked
                    ? 'bg-stone-950/40 border-stone-900 text-stone-600 opacity-60 cursor-not-allowed'
                    : `${world.palette.tabInactive} cursor-pointer`
                }`}
                title={`Explorar Mundo ${world.worldNumber}: ${world.name}`}
              >
                {!unlocked ? (
                  <Lock className="w-3 h-3 text-stone-500" />
                ) : (
                  <span className="text-sm">{world.emoji}</span>
                )}
                <span className="truncate">{world.regionLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 3. MAIN OVERWORLD CONTENT: ACTIVE STAGE CANVAS */}
      <main className="flex-1 w-full max-w-2xl lg:max-w-3xl mx-auto px-4 py-6 relative">
        <BiomeAtmosphere worldIndex={activeWorldIndex} />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentWorld.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: 'easeOut' }}
            className="w-full"
          >
            <SMB3MapStage
              world={currentWorld}
              clearedNodes={clearedNodes}
              activeAvatarSectorId={activeAvatarSectorId}
              avatarEmoji={avatarEmoji}
              isWorldUnlocked={isWorldUnlocked(activeWorldIndex)}
              isPreviousWorldCompleted={activeWorldIndex === 0 ? true : isWorldUnlocked(activeWorldIndex)}
              onNodeClick={(nodeDef) => handleNodeClick(nodeDef, currentWorld)}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. NODE DISCOVERY MODAL (3-Question Quiz & Instant Recipe Unlocking) */}
      <React.Suspense fallback={null}>
        <NodeDiscoveryModal
          isOpen={Boolean(inspectedNode)}
          onClose={() => setInspectedNode(null)}
          nodeDef={inspectedNode?.nodeDef || null}
          sectorData={inspectedNode?.sectorData || null}
          product={inspectedNode?.product || null}
          isCompleted={Boolean(
            inspectedNode?.nodeDef?.sectorId &&
            clearedNodes.includes(inspectedNode.nodeDef.sectorId)
          )}
          isAccessible={Boolean(
            inspectedNode?.nodeDef &&
            isNodeAccessible(inspectedNode.nodeDef, currentWorld)
          )}
          stars={
            inspectedNode?.nodeDef?.sectorId &&
            clearedNodes.includes(inspectedNode.nodeDef.sectorId)
              ? 3
              : 1
          }
          onNodeCleared={handleNodeCleared}
          onInspectCodex={(ing) => {
            setActiveCodexIngredient(ing);
          }}
          onNavigateToKitchen={(recipeId) => {
            setInspectedNode(null);
            if (onSelectRecipeForKitchen) {
              onSelectRecipeForKitchen(recipeId);
            } else {
              onNavigateTab('kitchen');
            }
          }}
          onNavigateToPantry={(ingredientId) => {
            setInspectedNode(null);
            if (onNavigateToPantry) {
              onNavigateToPantry(ingredientId);
            } else {
              onNavigateTab('pantry');
            }
          }}
        />
      </React.Suspense>

      {/* 5. BOTANICAL CODEX DETAIL MODAL */}
      <React.Suspense fallback={null}>
        <SuperfoodDetailModal
          ingredient={activeCodexIngredient}
          isOpen={Boolean(activeCodexIngredient)}
          onClose={() => setActiveCodexIngredient(null)}
          onNavigateToPantry={(ingId) => {
            setActiveCodexIngredient(null);
            if (onNavigateToPantry) {
              onNavigateToPantry(ingId);
            } else {
              onNavigateTab('pantry');
            }
          }}
          onSelectForCooking={(ingId) => {
            setActiveCodexIngredient(null);
            if (onSelectRecipeForKitchen) {
              onSelectRecipeForKitchen(ingId);
            }
          }}
        />
      </React.Suspense>
    </div>
  );
};

export default AndeanExplorationGame;
