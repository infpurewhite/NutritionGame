import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mountain,
  Sparkles,
  Lock,
  Flame,
  Star,
  Gift,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
  CheckCircle2,
  Layers,
  ArrowRight,
  Wind,
  ArrowUp,
  ArrowDown,
  Navigation,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useNutritionGame } from '../context/NutritionGameContext';
import { getAvatarById } from '../data/andeanAvatars';
import {
  BOLIVIAN_EXPLORATION_LEVELS,
  ExplorationSector,
  SectorProduct,
} from '../data/bolivianExplorationData';
import { retroAudio } from '../utils/retroAudio';
import { andeanWindAudio, AltitudinalDirection } from '../utils/andeanWindAudio';
import { haptics } from '../utils/haptics';
import { recordQuestAction } from '../utils/dailyQuestsManager';
import { AndeanIngredient } from '../types/nutrition';
import { ActiveTab } from './Navbar';
import { SuperfoodDetailModal } from './SuperfoodDetailModal';
import { NodeDetailCard } from './NodeDetailCard';
import { ChasquiLiveOpsModal } from './ChasquiLiveOpsModal';
import { useChasquiLiveOps } from '../hooks/useChasquiLiveOps';
import { RetroFlankingScenery, DynamicHighAltitudeFog } from './RetroSMB3SceneryDecor';
import { AndeanParallaxScenery } from './AndeanParallaxScenery';
import {
  AltitudinalTransitionOverlay,
  AltitudinalTransitionData,
} from './AltitudinalTransitionOverlay';
import {
  VerticalNodeDef,
  ALTITUDINAL_SECTORS_ORDER,
  BiomeSegment,
  BIOME_SEGMENTS,
  SECTOR_ID_ALIASES,
} from '../data/altitudinalSectorsData';

export type { VerticalNodeDef, BiomeSegment };
export { ALTITUDINAL_SECTORS_ORDER, BIOME_SEGMENTS, SECTOR_ID_ALIASES };

export interface UnifiedAltitudinalEcosystemProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectRecipeForKitchen?: (recipeId: string) => void;
  onNavigateToPantry?: (ingredientId: string) => void;
  onSwitchToGeographicMap?: () => void;
  targetSectorId?: string;
}

export type VerticalAltitudinalPathProps = UnifiedAltitudinalEcosystemProps;

/**
 * VerticalAltitudinalPath
 * Immersive Duolingo-style vertical altitudinal exploration through Bolivia's 3 ecological floors.
 *
 * Features:
 * - Animated scroll transition between ecological floors with cinematic HUD
 * - Andean wind synthesis via Web Audio API when ascending/descending
 * - Multi-layer background parallax (cordillera snowcaps, terraced foothills, drifting clouds, microclimates)
 * - Real-time altitude, oxygen, temperature, and wind speed telemetry
 * - Sequential node unlocking with 3-star mastery
 */
export const VerticalAltitudinalPath: React.FC<VerticalAltitudinalPathProps> = ({
  targetSectorId,
  onNavigateTab,
  onSelectRecipeForKitchen,
  onNavigateToPantry,
}) => {
  const {
    state,
    unlockIngredient,
    modifyPantryStock,
    addXP,
    triggerCelebration,
  } = useNutritionGame();

  const containerRef = useRef<HTMLDivElement>(null);
  const activeNodeRef = useRef<HTMLDivElement>(null);

  // Parallax scroll state
  const [scrollY, setScrollY] = useState<number>(0);
  const [maxScroll, setMaxScroll] = useState<number>(1);
  const lastScrollTimeRef = useRef<number>(Date.now());
  const lastScrollYRef = useRef<number>(0);

  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => retroAudio.isEnabled());

  // Real-time altitude indicator: 140 msnm at top (Amazonía) -> 4.300 msnm at bottom
  const [currentAltitude, setCurrentAltitude] = useState<number>(140);

  // Animated Floor Transition State
  const [transitionData, setTransitionData] = useState<AltitudinalTransitionData | null>(null);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Region Selector State (Tierras Bajas -> Valles -> Altiplano)
  const [activeRegionTab, setActiveRegionTab] = useState<string>('all');
  const [worldLockedAlert, setWorldLockedAlert] = useState<string | null>(null);

  // Selected node inspecting technical sheet in NodeDetailCard
  const [inspectedNode, setInspectedNode] = useState<{
    nodeDef: VerticalNodeDef;
    sectorData: ExplorationSector;
    product: SectorProduct;
  } | null>(null);

  // Codex detail modal
  const [isCodexModalOpen, setIsCodexModalOpen] = useState(false);
  const [activeCodexIngredient, setActiveCodexIngredient] = useState<AndeanIngredient | null>(null);

  // Chasqui liveops modal
  const [isLiveOpsModalOpen, setIsLiveOpsModalOpen] = useState(false);
  const { completedMissionsCount, totalMissionsCount } = useChasquiLiveOps();

  // Cleared nodes from localStorage
  const [clearedNodes, setClearedNodes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nutriandina_cleared_nodes');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((id: string) => SECTOR_ID_ALIASES[id] || id);
    } catch {
      return [];
    }
  });

  const [claimedBiomeRewards, setClaimedBiomeRewards] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nutriandina_claimed_biome_rewards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Current avatar configuration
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

  // Sector Data Map lookup
  const sectorDataMap = useMemo(() => {
    const map = new Map<string, ExplorationSector>();
    BOLIVIAN_EXPLORATION_LEVELS.forEach((level) => {
      level.sectors.forEach((sec) => map.set(sec.id, sec));
    });
    return map;
  }, []);

  /**
   * Lógica de bloqueo secuencial
   */
  const isNodeUnlocked = useCallback(
    (index: number): boolean => {
      if (index === 0) return true;
      const currentNode = ALTITUDINAL_SECTORS_ORDER[index];
      if (clearedNodes.includes(currentNode.sectorId)) return true;

      const superiorNode = ALTITUDINAL_SECTORS_ORDER[index - 1];
      return Boolean(superiorNode && clearedNodes.includes(superiorNode.sectorId));
    },
    [clearedNodes]
  );

  // Active sector definition: the first accessible node from the top that is not yet completed
  const activeSectorDef = useMemo(() => {
    for (let i = 0; i < ALTITUDINAL_SECTORS_ORDER.length; i++) {
      const node = ALTITUDINAL_SECTORS_ORDER[i];
      if (!clearedNodes.includes(node.sectorId) && isNodeUnlocked(i)) {
        return node;
      }
    }
    return ALTITUDINAL_SECTORS_ORDER[ALTITUDINAL_SECTORS_ORDER.length - 1];
  }, [clearedNodes, isNodeUnlocked]);

  const activeAvatarSectorId = activeSectorDef.sectorId;

  // Region completion checks
  const isWorld1Completed = useMemo(() => {
    return BIOME_SEGMENTS[0].sectorIndices.every((idx) =>
      clearedNodes.includes(ALTITUDINAL_SECTORS_ORDER[idx].sectorId)
    );
  }, [clearedNodes]);

  const isWorld2Completed = useMemo(() => {
    return BIOME_SEGMENTS[1].sectorIndices.every((idx) =>
      clearedNodes.includes(ALTITUDINAL_SECTORS_ORDER[idx].sectorId)
    );
  }, [clearedNodes]);

  const isWorldUnlocked = useCallback(
    (segmentIndex: number): boolean => {
      if (segmentIndex === 0) return true;
      if (segmentIndex === 1) return isWorld1Completed;
      if (segmentIndex === 2) return isWorld1Completed && isWorld2Completed;
      return true;
    },
    [isWorld1Completed, isWorld2Completed]
  );

  // Altitudinal telemetry
  const oxygenLevel = useMemo(() => {
    return Math.max(60, Math.round(100 - ((currentAltitude - 140) / 4160) * 40));
  }, [currentAltitude]);

  const windSpeedKmH = useMemo(() => {
    // 10 km/h in lowlands up to 45 km/h on Sajama summits
    const ratio = (currentAltitude - 140) / 4160;
    return Math.round(10 + ratio * 35);
  }, [currentAltitude]);

  const temperatureC = useMemo(() => {
    // 28°C in Amazonia down to -2°C in high altitude Puna
    const ratio = (currentAltitude - 140) / 4160;
    return Math.round(28 - ratio * 30);
  }, [currentAltitude]);

  const currentFloorSegment = useMemo(() => {
    if (currentAltitude <= 1300) return BIOME_SEGMENTS[0];
    if (currentAltitude <= 3000) return BIOME_SEGMENTS[1];
    return BIOME_SEGMENTS[2];
  }, [currentAltitude]);

  // Initial Scroll
  useEffect(() => {
    if (targetSectorId) return; // Skip if navigating to a specific target sector
    const timer = setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [targetSectorId]);

  // Handle smooth scroll & auto-inspection when navigating from Geographic Map
  useEffect(() => {
    if (!targetSectorId) return;
    const resolvedId = SECTOR_ID_ALIASES[targetSectorId] || targetSectorId;

    // Find the sector node index in ALTITUDINAL_SECTORS_ORDER
    const sectorIndex = ALTITUDINAL_SECTORS_ORDER.findIndex(
      (s) => s.sectorId === resolvedId || s.sectorId === targetSectorId
    );

    if (sectorIndex === -1) return;

    // Check which segment this index belongs to
    const segment = BIOME_SEGMENTS.find((s) => s.sectorIndices.includes(sectorIndex));
    if (segment && activeRegionTab !== 'all' && activeRegionTab !== segment.id) {
      setActiveRegionTab('all');
    }

    const timer = setTimeout(() => {
      const nodeEl =
        document.getElementById(`sector-${resolvedId}`) ||
        document.getElementById(`sector-${targetSectorId}`) ||
        document.getElementById(`node-${resolvedId}`);
      if (nodeEl) {
        nodeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const nodeDef = ALTITUDINAL_SECTORS_ORDER[sectorIndex];
      if (nodeDef) {
        handleNodeClick(nodeDef, sectorIndex);
      }
    }, 280);

    return () => clearTimeout(timer);
  }, [targetSectorId, activeRegionTab]);

  /**
   * Handle scroll with parallax coordinate updates and dynamic wind audio synthesis.
   */
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const currentY = el.scrollTop;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) return;

    setScrollY(currentY);
    setMaxScroll(max);

    // Calculate altitude interpolation (140 msnm -> 4.300 msnm)
    const ratio = Math.max(0, Math.min(1, currentY / max));
    const interpolatedAlt = Math.round(140 + ratio * (4300 - 140));
    setCurrentAltitude(interpolatedAlt);

    // Calculate scroll delta & velocity for dynamic wind sound
    const now = Date.now();
    const timeDiff = Math.max(16, now - lastScrollTimeRef.current);
    const diffY = currentY - lastScrollYRef.current;
    const scrollSpeed = (Math.abs(diffY) / timeDiff) * 16;
    const direction: AltitudinalDirection = diffY > 0 ? 'up' : 'down'; // In this vertical path, scrolling down = climbing higher altitude

    lastScrollTimeRef.current = now;
    lastScrollYRef.current = currentY;

    // Trigger subtle dynamic scroll wind if sound is enabled and scrolling actively
    if (Math.abs(diffY) > 8 && soundEnabled) {
      andeanWindAudio.triggerScrollWind(interpolatedAlt, scrollSpeed, direction);
    }
  }, [soundEnabled]);

  /**
   * Transición de scroll animada entre pisos ecológicos con efectos de paralaje y sonidos de viento.
   */
  const handleAnimatedFloorTransition = useCallback(
    (tabId: string, segmentIndex: number) => {
      if (tabId !== 'all') {
        const unlocked = isWorldUnlocked(segmentIndex);
        if (!unlocked) {
          retroAudio.playLockedSound();
          haptics.trigger('warning');
          const prevWorldName =
            segmentIndex === 1 ? 'Tierras Bajas & Amazonía' : 'Valles Fértiles';
          setWorldLockedAlert(
            `🔒 Completa todos los nodos de ${prevWorldName} para desbloquear esta región.`
          );
          setTimeout(() => setWorldLockedAlert(null), 3500);
          return;
        }
      }

      haptics.trigger('medium');
      setActiveRegionTab(tabId);

      const targetSegment =
        tabId === 'all' ? BIOME_SEGMENTS[0] : BIOME_SEGMENTS[segmentIndex];
      const targetAltitude = tabId === 'all' ? 140 : targetSegment.baseAltitude;

      // Determine movement direction: 'up' (ascenso a mayor altitud) or 'down' (descenso)
      const direction: AltitudinalDirection =
        targetAltitude >= currentAltitude ? 'up' : 'down';

      // 1. Play Synthesized Andean Wind Gust via Web Audio API
      andeanWindAudio.playWindGust(direction, targetAltitude);

      // 2. Trigger Travel HUD & Wind Streaks Overlay
      const targetFloorName =
        tabId === 'all'
          ? 'Piso 1: Tierras Bajas & Amazonía'
          : targetSegment.title;

      const targetAltDisplay =
        tabId === 'all' ? '140 msnm' : targetSegment.altitudeRange;

      const altRatio = (targetAltitude - 140) / 4160;
      const targetOxygen = Math.max(60, Math.round(100 - altRatio * 40));
      const targetWindSpeed = Math.round(10 + altRatio * 35);
      const targetTemp = Math.round(28 - altRatio * 30);

      setTransitionData({
        direction,
        fromFloorName: currentFloorSegment.title,
        toFloorName: targetFloorName,
        targetAltitudeMeters: targetAltitude,
        targetAltitudeDisplay: targetAltDisplay,
        biomeEmoji: targetSegment.emoji,
        themeColor: targetSegment.accentBorder,
        stats: {
          oxygen: targetOxygen,
          windSpeedKmH: targetWindSpeed,
          temperatureC: targetTemp,
        },
      });

      // 3. Perform Animated Smooth Scroll to the Floor Section
      if (tabId === 'all') {
        if (containerRef.current) {
          containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        const targetElement = document.getElementById(tabId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      // 4. Clear transition overlay after animation completes
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = setTimeout(() => {
        setTransitionData(null);
      }, 1600);
    },
    [currentAltitude, currentFloorSegment, isWorldUnlocked]
  );

  const handleToggleSound = () => {
    const next = retroAudio.toggleSound();
    setSoundEnabled(next);
    if (!next) {
      andeanWindAudio.stopScrollWind();
    }
  };

  /**
   * Manejador de clic en el nodo con bloqueo secuencial
   */
  const handleNodeClick = (nodeDef: VerticalNodeDef, index: number) => {
    const isAccessible = isNodeUnlocked(index);
    if (!isAccessible) {
      retroAudio.playLockedSound();
      haptics.trigger('warning');
      return;
    }

    retroAudio.playStepSound();
    haptics.trigger('selection');

    const sectorData =
      sectorDataMap.get(nodeDef.sectorId) ||
      sectorDataMap.get(SECTOR_ID_ALIASES[nodeDef.sectorId] || '') ||
      BOLIVIAN_EXPLORATION_LEVELS[0].sectors[0];

    const foundProduct =
      sectorData.products?.find((p) => p.ingredientId === nodeDef.ingredientId) ||
      sectorData.products?.find((p) => p.ingredientId) ||
      sectorData.products?.[0];

    const product: SectorProduct = {
      ingredientId: nodeDef.ingredientId,
      name: nodeDef.shortName,
      nativeName: foundProduct?.nativeName || nodeDef.shortName,
      scientificName: foundProduct?.scientificName || 'Especie andina autóctona',
      imageEmoji: nodeDef.biomeEmoji,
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
  };

  // Unlock Success Handler
  const handleUnlockSuccess = (
    product: SectorProduct,
    _sector: ExplorationSector,
    nodeDef: VerticalNodeDef
  ) => {
    retroAudio.playSuccessSound();
    haptics.trigger('heavy');

    try {
      confetti({
        particleCount: 95,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#fbbf24', '#06b6d4'],
      });
    } catch {}

    unlockIngredient(product.ingredientId);
    modifyPantryStock(product.ingredientId, product.pantryRewardGrams || 200);
    addXP(product.xpReward || 150, `Descubriste: ${product.name}`);
    recordQuestAction('explore');
    recordQuestAction('trivia');

    setClearedNodes((prev) => {
      const next = Array.from(new Set([...prev, nodeDef.sectorId]));
      localStorage.setItem('nutriandina_cleared_nodes', JSON.stringify(next));
      return next;
    });

    triggerCelebration({
      id: `unlock_${product.ingredientId}_${Date.now()}`,
      title: '¡Superalimento Desbloqueado!',
      subtitle: `Has recolectado ${product.pantryRewardGrams || 200}g de ${product.name} para tu Alacena.`,
      xpReward: product.xpReward || 150,
      type: 'ingredient_unlocked',
      emoji: nodeDef.biomeEmoji,
      actionTab: 'pantry',
      actionLabel: 'Ver en Alacena',
    });
  };

  // Claim Biome Segment Milestones
  const handleClaimBiomeReward = (segment: BiomeSegment) => {
    if (claimedBiomeRewards.includes(segment.id)) return;

    retroAudio.playSuccessSound();
    haptics.trigger('heavy');

    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981'],
      });
    } catch {}

    addXP(segment.rewardXP, `Completaste hito: ${segment.title}`);
    modifyPantryStock(segment.rewardPantryIngredientId, segment.rewardPantryGrams);

    setClaimedBiomeRewards((prev) => {
      const next = [...prev, segment.id];
      localStorage.setItem('nutriandina_claimed_biome_rewards', JSON.stringify(next));
      return next;
    });

    triggerCelebration({
      id: `milestone_${segment.id}_${Date.now()}`,
      title: `¡Piso Ecológico Completado!`,
      subtitle: `Recompensa de hito: +${segment.rewardXP} XP y ${segment.rewardPantryGrams}g agregados a tu Alacena.`,
      xpReward: segment.rewardXP,
      type: 'challenge_completed',
      emoji: '🏆',
      actionTab: 'kitchen',
      actionLabel: 'Cocinar en Fogón',
    });
  };

  const handleNavigateToPantry = (ingredientId: string) => {
    setInspectedNode(null);
    if (onNavigateToPantry) {
      onNavigateToPantry(ingredientId);
    } else {
      onNavigateTab('pantry');
    }
  };

  // Bézier path geometry
  const nodeRowHeight = 135;
  const topStartOffset = 65;
  const totalPathHeight = ALTITUDINAL_SECTORS_ORDER.length * nodeRowHeight + 100;

  const bezierPathD = useMemo(() => {
    const points = ALTITUDINAL_SECTORS_ORDER.map((node, i) => ({
      x: node.xPercent,
      y: topStartOffset + i * nodeRowHeight,
    }));

    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const midY = (p1.y + p2.y) / 2;
      d += ` C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
    }
    return d;
  }, []);

  return (
    <div
      id="vertical-altitudinal-path-container"
      className="relative w-full min-h-screen bg-[#0a0705] text-stone-100 flex flex-col font-sans select-none overflow-hidden"
    >
      {/* 1. RADICAL MINIMAL STICKY TOP BAR (Duolingo Style HUD) */}
      <header className="sticky top-0 z-40 bg-[#120d09]/95 backdrop-blur-md border-b-2 border-[#2b1f17] px-3.5 py-2.5 shadow-lg flex items-center justify-between">
        {/* Real-time Altitude & Oxygen Level badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#1d1611] border border-amber-500/30 text-amber-300 font-mono text-xs font-bold shadow-inner">
            <Mountain className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentAltitude} msnm</span>
          </div>

          <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-black/40 border border-stone-800 text-stone-300 font-mono text-[11px] font-bold">
            <Zap className="w-3 h-3 text-cyan-400" />
            <span>{oxygenLevel}% O₂</span>
          </div>

          {/* Dynamic Wind Telemetry Badge */}
          <div
            className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl bg-black/40 border border-stone-800 text-stone-300 font-mono text-[11px] font-bold"
            title="Velocidad del viento andino en tiempo real"
          >
            <Wind className="w-3 h-3 text-amber-300 animate-pulse" />
            <span>{windSpeedKmH} km/h</span>
          </div>
        </div>

        {/* Center: Superfood Discovery Counter */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#1d1611] border border-stone-800 font-mono text-xs font-bold text-amber-400">
          <span>🌰</span>
          <span>
            {clearedNodes.length}/{ALTITUDINAL_SECTORS_ORDER.length}
          </span>
          <span className="hidden sm:inline text-[10px] text-stone-400 font-sans">
            Descubiertos
          </span>
        </div>

        {/* Right: Chasqui Mission Trigger & Sound Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLiveOpsModalOpen(true)}
            className="flex items-center gap-1 px-2 py-1 rounded-xl bg-[#261912] hover:bg-[#332219] text-amber-300 border border-amber-500/40 text-xs font-mono font-bold transition active:scale-95 cursor-pointer"
            title="Misiones Chasqui"
          >
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
            <span>
              {completedMissionsCount}/{totalMissionsCount}
            </span>
          </button>

          <button
            onClick={handleToggleSound}
            className="p-1.5 rounded-xl bg-[#18110b] border border-stone-800 text-stone-400 hover:text-stone-200 transition cursor-pointer"
            aria-label={soundEnabled ? 'Silenciar audio y viento' : 'Activar audio y viento'}
            title={soundEnabled ? 'Viento y audio activados' : 'Audio silenciado'}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-stone-500" />
            )}
          </button>
        </div>
      </header>

      {/* 2. REGION SELECTOR TABS WITH ANIMATED FLOOR TRANSITION TRIGGERS */}
      <nav
        aria-label="Selector de Pisos Ecológicos con Transición Animada"
        className="bg-[#100b08] border-b border-[#2b1f17] px-3 py-2 z-30 sticky top-[53px]"
      >
        <div className="flex items-center gap-1.5 w-full max-w-xl md:max-w-2xl mx-auto">
          {BIOME_SEGMENTS.map((segment, idx) => {
            const unlocked = isWorldUnlocked(idx);
            const isSelected = activeRegionTab === segment.id;
            const regionShortName =
              idx === 0 ? 'Tierras Bajas' : idx === 1 ? 'Valles' : 'Altiplano';

            return (
              <button
                key={segment.id}
                type="button"
                onClick={() => handleAnimatedFloorTransition(segment.id, idx)}
                className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold font-sans transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                  isSelected
                    ? idx === 0
                      ? 'bg-emerald-950/90 border-emerald-500 text-emerald-300 shadow-sm'
                      : idx === 1
                      ? 'bg-amber-950/90 border-amber-500 text-amber-300 shadow-sm'
                      : 'bg-rose-950/90 border-rose-500 text-rose-300 shadow-sm'
                    : !unlocked
                    ? 'bg-stone-950/50 border-stone-800/80 text-stone-500 opacity-60'
                    : idx === 0
                    ? 'bg-[#141d16] border-emerald-900/60 text-emerald-400 hover:border-emerald-700'
                    : idx === 1
                    ? 'bg-[#1c1611] border-amber-900/60 text-amber-400 hover:border-amber-700'
                    : 'bg-[#1e1215] border-rose-900/60 text-rose-400 hover:border-rose-700'
                }`}
                title={`Volar a ${segment.title} con efectos de viento`}
              >
                {!unlocked ? (
                  <Lock className="w-3 h-3 text-stone-500" />
                ) : (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      idx === 0
                        ? 'bg-emerald-400'
                        : idx === 1
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`}
                  />
                )}
                <span>{regionShortName}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* World locked warning alert banner */}
      <AnimatePresence>
        {worldLockedAlert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-amber-950/95 border-b border-amber-500/50 px-4 py-2 text-center text-xs text-amber-200 font-semibold sticky top-[95px] z-30 shadow-md"
          >
            {worldLockedAlert}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. CINEMATIC ALTITUDINAL TRANSITION OVERLAY (WIND STREAKS & HUD) */}
      <AltitudinalTransitionOverlay transitionData={transitionData} />

      {/* 4. VERTICAL DUOLINGO SERPENTINE CANVAS (WITH MULTI-LAYER PARALLAX) */}
      <main
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 relative scroll-smooth focus:outline-hidden pb-28"
      >
        {/* Atmospheric & Cordillera Mountain Parallax Backdrop */}
        <AndeanParallaxScenery
          scrollY={scrollY}
          maxScroll={maxScroll}
          currentAltitude={currentAltitude}
          totalPathHeight={totalPathHeight}
        />

        <div
          className="relative w-full max-w-lg md:max-w-xl mx-auto z-10"
          style={{ minHeight: `${totalPathHeight}px` }}
        >
          {/* Background Serpentine Bézier Curves SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 100 ${totalPathHeight}`}
            preserveAspectRatio="none"
          >
            {/* Outer road boundary */}
            <path
              d={bezierPathD}
              stroke="#1b120b"
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
            />
            {/* Inner road bed */}
            <path
              d={bezierPathD}
              stroke="#2a1b11"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            {/* Retro dashed center line */}
            <path
              d={bezierPathD}
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
              opacity="0.8"
            />
          </svg>

          {/* Render Sections & Nodes in Top-to-Bottom order */}
          {BIOME_SEGMENTS.map((segment, segmentIdx) => {
            const isSegmentCompleted = segment.sectorIndices.every((idx) =>
              clearedNodes.includes(ALTITUDINAL_SECTORS_ORDER[idx].sectorId)
            );
            const isRewardClaimed = claimedBiomeRewards.includes(segment.id);

            return (
              <section
                key={segment.id}
                id={segment.id}
                className="relative z-10 mb-8 scroll-mt-32"
              >
                {/* Ecological Floor Section Header with Animated Transition Wind Sound trigger */}
                <div
                  className={`w-full mb-6 p-2.5 sm:p-3 rounded-2xl ${segment.accentBg} border-2 ${segment.accentBorder} flex items-center justify-between gap-2 shadow-md`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{segment.emoji}</span>
                    <div>
                      <h3
                        className={`text-xs sm:text-sm font-black font-display ${segment.accentText}`}
                      >
                        {segment.title}
                      </h3>
                      <span className="text-[10px] font-mono text-stone-400">
                        {segment.altitudeRange}
                      </span>
                    </div>
                  </div>

                  {/* Claimable Milestone Chest */}
                  <button
                    onClick={() => handleClaimBiomeReward(segment)}
                    disabled={isRewardClaimed}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition active:scale-95 cursor-pointer border ${
                      isRewardClaimed
                        ? 'bg-stone-900 border-stone-800 text-stone-500 cursor-default'
                        : isSegmentCompleted
                        ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 border-yellow-300 shadow-md animate-bounce'
                        : 'bg-stone-900/80 border-stone-700 text-stone-400 opacity-75'
                    }`}
                  >
                    {isRewardClaimed ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Reclamado</span>
                      </>
                    ) : (
                      <>
                        <Gift className="w-3.5 h-3.5" />
                        <span>+{segment.rewardXP} XP</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Nodes inside this Biome Segment */}
                <div className="relative space-y-12 sm:space-y-14">
                  {/* Dynamic High-Altitude Fog Layer for Piso 3 (Altiplano Sagrado) */}
                  {(segment.id === 'biome-highlands' ||
                    segment.id === 'piso_3_altiplano') && (
                    <DynamicHighAltitudeFog />
                  )}

                  {segment.sectorIndices.map((sectorIndex, idxInSegment) => {
                    const nodeDef = ALTITUDINAL_SECTORS_ORDER[sectorIndex];
                    const isAccessible = isNodeUnlocked(sectorIndex);
                    const isCleared = clearedNodes.includes(nodeDef.sectorId);
                    const isAvatarHere = activeAvatarSectorId === nodeDef.sectorId;
                    const stars = isCleared ? 3 : isAccessible ? 1 : 0;

                    return (
                      <div
                        key={nodeDef.sectorId}
                        id={`sector-${nodeDef.sectorId}`}
                        data-node-id={`node-${nodeDef.sectorId}`}
                        className="relative w-full"
                      >
                        {/* Retro SMB3 Flanking Scenery Sprite */}
                        <RetroFlankingScenery
                          segmentId={segment.id}
                          nodeIndexInSegment={idxInSegment}
                          nodeXPercent={nodeDef.xPercent}
                          sectorId={nodeDef.sectorId}
                        />

                        <div
                          ref={isAvatarHere ? activeNodeRef : null}
                          className={`relative flex flex-col items-center justify-center transition-all duration-200 ${
                            !isAccessible
                              ? 'opacity-40 grayscale select-none'
                              : 'opacity-100'
                          }`}
                          style={{
                            left: `${nodeDef.xPercent}%`,
                            transform:
                              nodeDef.xPercent === 50
                                ? 'translateX(-50%)'
                                : nodeDef.xPercent < 50
                                ? 'translateX(-30%)'
                                : 'translateX(-70%)',
                          }}
                        >
                          {/* Animated Avatar Marker over Current Node */}
                          {isAvatarHere && isAccessible && (
                            <motion.div
                              initial={{ y: -8 }}
                              animate={{ y: [0, -7, 0] }}
                              transition={{
                                repeat: Infinity,
                                duration: 1.8,
                                ease: 'easeInOut',
                              }}
                              className="absolute -top-11 z-30 flex flex-col items-center pointer-events-none"
                            >
                              <div className="text-2xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
                                {avatarEmoji}
                              </div>
                              <div className="w-2.5 h-1 bg-black/60 rounded-full blur-2xs" />
                            </motion.div>
                          )}

                          {/* Duolingo Circular Button */}
                          <button
                            onClick={(e) => {
                              if (!isAccessible) {
                                e.preventDefault();
                                e.stopPropagation();
                                retroAudio.playLockedSound();
                                haptics.trigger('warning');
                                return;
                              }
                              handleNodeClick(nodeDef, sectorIndex);
                            }}
                            disabled={!isAccessible}
                            aria-disabled={!isAccessible}
                            aria-label={`${nodeDef.shortName}${
                              !isAccessible
                                ? ' (Bloqueado - Completa el nodo inmediatamente superior)'
                                : ''
                            }`}
                            className={`relative group w-20 h-20 sm:w-22 sm:h-22 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-150 active:translate-y-1 focus:outline-hidden ${
                              !isAccessible
                                ? 'bg-[#16110f] border-stone-800 shadow-none cursor-not-allowed opacity-50 ring-0 pointer-events-auto'
                                : isCleared
                                ? `bg-gradient-to-tr ${nodeDef.colorScheme.bgGradient} ${nodeDef.colorScheme.border} ${nodeDef.colorScheme.shadow3D} cursor-pointer hover:brightness-110 active:shadow-[0_2px_0_#1e3a8a]`
                                : `bg-gradient-to-tr ${nodeDef.colorScheme.bgGradient} ${nodeDef.colorScheme.border} ${nodeDef.colorScheme.shadow3D} ring-4 ring-amber-400/80 ring-offset-2 ring-offset-black cursor-pointer hover:brightness-110 active:shadow-[0_2px_0_#78350f]`
                            }`}
                          >
                            {!isAccessible ? (
                              <div className="flex flex-col items-center justify-center">
                                <Lock className="w-6 h-6 text-stone-500 mb-0.5" />
                                <span className="text-[9px] font-mono font-bold text-stone-500 uppercase tracking-wider">
                                  Bloqueado
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center">
                                <span className="text-3xl filter drop-shadow-md leading-none">
                                  {nodeDef.biomeEmoji}
                                </span>
                                {isCleared && (
                                  <span className="absolute -top-1 -right-1 bg-amber-400 rounded-full p-0.5 shadow-md">
                                    <CheckCircle2 className="w-4 h-4 fill-amber-300 text-stone-950" />
                                  </span>
                                )}
                              </div>
                            )}
                          </button>

                          {/* 1-to-3 Star Rating */}
                          <div className="flex items-center gap-0.5 mt-2 justify-center">
                            {[1, 2, 3].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= stars
                                    ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_4px_rgba(250,204,21,0.7)]'
                                    : 'text-stone-700 fill-stone-900'
                                }`}
                              />
                            ))}
                          </div>

                          {/* Short Label Underneath */}
                          <div className="flex flex-col items-center mt-1 max-w-[115px]">
                            <span
                              className={`text-xs font-bold font-sans text-center tracking-tight leading-tight ${
                                isAccessible
                                  ? 'text-stone-200'
                                  : 'text-stone-500 line-clamp-1'
                              }`}
                            >
                              {nodeDef.shortName}
                            </span>
                            {!isAccessible && (
                              <span className="text-[9.5px] font-mono text-stone-500 flex items-center gap-0.5 mt-0.5">
                                <Lock className="w-2.5 h-2.5 text-stone-600 inline" />
                                <span>Requiere anterior</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* 5. QUICK ALTITUDINAL FLIGHT DOCK (Floating bottom-right jump controls) */}
      <aside
        aria-label="Vuelo Altitudinal Rápido"
        className="fixed bottom-24 right-4 z-30 flex flex-col items-end gap-1.5 pointer-events-auto"
      >
        <div className="bg-[#120d09]/95 backdrop-blur-md border border-amber-500/40 shadow-xl rounded-2xl p-1.5 flex flex-col gap-1">
          {/* Quick jump to Altiplano (3.800m) if below */}
          {currentAltitude < 3200 && (
            <button
              onClick={() => handleAnimatedFloorTransition('piso_3_altiplano', 2)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 rounded-xl text-[11px] font-bold text-rose-200 transition active:scale-95 cursor-pointer shadow-sm group"
              title="Ascender al Altiplano con viento de montaña"
            >
              <ArrowUp className="w-3.5 h-3.5 text-rose-400 group-hover:-translate-y-0.5 transition-transform" />
              <span>Altiplano</span>
            </button>
          )}

          {/* Quick jump to Valles (2.000m) */}
          {(currentAltitude <= 1300 || currentAltitude >= 3300) && (
            <button
              onClick={() => handleAnimatedFloorTransition('piso_2_valles', 1)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/50 rounded-xl text-[11px] font-bold text-amber-200 transition active:scale-95 cursor-pointer shadow-sm group"
              title="Volar a los Valles con brisa templada"
            >
              <Navigation className="w-3 h-3 text-amber-400 group-hover:rotate-45 transition-transform" />
              <span>Valles</span>
            </button>
          )}

          {/* Quick jump to Amazonia (140m) if above */}
          {currentAltitude > 1400 && (
            <button
              onClick={() => handleAnimatedFloorTransition('piso_1_amazonia', 0)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/50 rounded-xl text-[11px] font-bold text-emerald-200 transition active:scale-95 cursor-pointer shadow-sm group"
              title="Descender a la Amazonía con brisa tropical"
            >
              <ArrowDown className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-y-0.5 transition-transform" />
              <span>Amazonía</span>
            </button>
          )}
        </div>
      </aside>

      {/* 6. NODE DETAIL CARD (With Sequential Lock & Yuka Cascade) */}
      <NodeDetailCard
        isOpen={Boolean(inspectedNode)}
        onClose={() => setInspectedNode(null)}
        nodeDef={inspectedNode?.nodeDef || null}
        sectorData={inspectedNode?.sectorData || null}
        product={inspectedNode?.product || null}
        isCompleted={
          inspectedNode
            ? clearedNodes.includes(inspectedNode.nodeDef.sectorId)
            : false
        }
        isAccessible={
          inspectedNode
            ? isNodeUnlocked(
                ALTITUDINAL_SECTORS_ORDER.findIndex(
                  (n) => n.sectorId === inspectedNode.nodeDef.sectorId
                )
              )
            : false
        }
        stars={
          inspectedNode
            ? clearedNodes.includes(inspectedNode.nodeDef.sectorId)
              ? 3
              : 1
            : 0
        }
        onUnlockSuccess={handleUnlockSuccess}
        onNavigateToPantry={handleNavigateToPantry}
        onNavigateToKitchen={onSelectRecipeForKitchen}
        onOpenCodex={(ingredient) => {
          setActiveCodexIngredient(ingredient || null);
          setIsCodexModalOpen(true);
        }}
      />

      {/* 7. BOTANICAL CODEX DETAIL MODAL */}
      <SuperfoodDetailModal
        ingredient={activeCodexIngredient}
        isOpen={isCodexModalOpen}
        onClose={() => {
          setIsCodexModalOpen(false);
          setActiveCodexIngredient(null);
        }}
        onSelectForCooking={(ingId) => {
          setIsCodexModalOpen(false);
          if (onSelectRecipeForKitchen) {
            onSelectRecipeForKitchen(ingId);
          }
        }}
      />

      {/* 8. CHASQUI LIVEOPS POPUP MODAL */}
      <ChasquiLiveOpsModal
        isOpen={isLiveOpsModalOpen}
        onClose={() => setIsLiveOpsModalOpen(false)}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
};

export default VerticalAltitudinalPath;
