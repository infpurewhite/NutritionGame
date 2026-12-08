import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Mountain,
  Sparkles,
  CheckCircle2,
  Lock,
  ChevronRight,
  ChevronLeft,
  Flame,
  Award,
  BookOpen,
  UtensilsCrossed,
  Layers,
  Volume2,
  VolumeX,
  Footprints,
  Info,
  Sun,
  Wind,
  Droplets,
  HelpCircle,
  X,
  Target,
  Gamepad2,
  ArrowRight,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { getAvatarById } from '../data/andeanAvatars';
import {
  BOLIVIAN_EXPLORATION_LEVELS,
  ExplorationSector,
  SectorProduct,
} from '../data/bolivianExplorationData';
import { retroAudio } from '../utils/retroAudio';
import { AndeanProfileModal } from './AndeanProfileModal';
import { AndeanFullBodyAvatar } from './AndeanFullBodyAvatar';
import { AvatarSelectionModal } from './AvatarSelectionModal';
import { SuperfoodDetailModal } from './SuperfoodDetailModal';
import { RewardedAdRewardButton } from './RewardedAdRewardButton';
import { recordQuestAction } from '../utils/dailyQuestsManager';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanIngredient } from '../types/nutrition';
import { ActiveTab } from './Navbar';
import {
  EcologicalWorldIcon,
  EcologicalWorldBadge,
  WorldAmazoniaIcon,
  WorldYungasIcon,
  WorldVallesIcon,
  WorldAltiplanoIcon,
  getEcologicalWorld,
  EcologicalWorldId,
} from './icons/EcologicalWorldIcons';

export interface MapNodeDef {
  sectorId: string;
  sectorNumber: number;
  levelNumber: number;
  worldKey: EcologicalWorldId;
  name: string;
  shortName: string;
  department: string;
  altitude: string;
  x: number; // percentage in full traverse 0-100
  y: number; // percentage in full traverse 0-100
  regionalX: number; // percentage in regional map 0-100
  regionalY: number; // percentage in regional map 0-100
  biomeType: 'salar' | 'puna' | 'cumbre' | 'lago' | 'valle' | 'canon' | 'yungas' | 'selva';
  biomeEmoji: string;
  color: string;
}

// Fixed board positions for the 8 sectors along the 4 ecological worlds of Bolivia
export const ANDEAN_MAP_NODES: MapNodeDef[] = [
  // Mundo 1: Altiplano
  {
    sectorId: 'sector_uyuni_salina',
    sectorNumber: 1,
    levelNumber: 1,
    worldKey: 'altiplano',
    name: 'Desierto Blanco de Uyuni & Puna Austral',
    shortName: 'Salar de Uyuni',
    department: 'Potosí',
    altitude: '3.656 m',
    x: 10,
    y: 60,
    regionalX: 30,
    regionalY: 55,
    biomeType: 'salar',
    biomeEmoji: '🧂',
    color: '#f59e0b',
  },
  {
    sectorId: 'sector_titikaka_tiwanaku',
    sectorNumber: 2,
    levelNumber: 1,
    worldKey: 'altiplano',
    name: 'Riberas Sagradas del Titikaka & Tiwanaku',
    shortName: 'Lago Titikaka',
    department: 'La Paz Altiplano',
    altitude: '3.812 m',
    x: 22,
    y: 35,
    regionalX: 70,
    regionalY: 45,
    biomeType: 'lago',
    biomeEmoji: '🌊',
    color: '#38bdf8',
  },
  // Mundo 2: Valles
  {
    sectorId: 'sector_mizque_cliza',
    sectorNumber: 3,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Valle Alto de Mizque & Cliza',
    shortName: 'Valle de Mizque',
    department: 'Cochabamba',
    altitude: '2.558 m',
    x: 36,
    y: 62,
    regionalX: 30,
    regionalY: 55,
    biomeType: 'valle',
    biomeEmoji: '🌽',
    color: '#10b981',
  },
  {
    sectorId: 'sector_padilla_cinti',
    sectorNumber: 4,
    levelNumber: 2,
    worldKey: 'valles',
    name: 'Quebradas de Padilla & Cañones de Cinti',
    shortName: 'Cañones de Cinti',
    department: 'Chuquisaca & Tarija',
    altitude: '2.100 m',
    x: 48,
    y: 38,
    regionalX: 70,
    regionalY: 45,
    biomeType: 'canon',
    biomeEmoji: '🌶️',
    color: '#f97316',
  },
  // Mundo 3: Yungas
  {
    sectorId: 'sector_coroico_caranavi',
    sectorNumber: 5,
    levelNumber: 3,
    worldKey: 'yungas',
    name: 'Bosques Nublados de Coroico & Caranavi',
    shortName: 'Coroico Yungas',
    department: 'La Paz Yungas',
    altitude: '1.200 m',
    x: 62,
    y: 62,
    regionalX: 30,
    regionalY: 55,
    biomeType: 'yungas',
    biomeEmoji: '🍃',
    color: '#06b6d4',
  },
  {
    sectorId: 'sector_chapare_tropico',
    sectorNumber: 6,
    levelNumber: 3,
    worldKey: 'yungas',
    name: 'Ceja de Selva & Chapare Subtropical',
    shortName: 'Chapare Trópico',
    department: 'Cochabamba Subtropical',
    altitude: '800 m',
    x: 74,
    y: 36,
    regionalX: 70,
    regionalY: 45,
    biomeType: 'selva',
    biomeEmoji: '🌿',
    color: '#059669',
  },
  // Mundo 4: Amazonía
  {
    sectorId: 'sector_manuripi_riberalta',
    sectorNumber: 7,
    levelNumber: 4,
    worldKey: 'amazonia',
    name: 'Selva del Manuripi & Riberalta',
    shortName: 'Selva Riberalta',
    department: 'Pando & Beni',
    altitude: '140 m',
    x: 86,
    y: 28,
    regionalX: 30,
    regionalY: 55,
    biomeType: 'selva',
    biomeEmoji: '🌰',
    color: '#047857',
  },
  {
    sectorId: 'sector_chiquitos_amazonia',
    sectorNumber: 8,
    levelNumber: 4,
    worldKey: 'amazonia',
    name: 'Llanos de Chiquitos & Bosque Seco',
    shortName: 'Llanos Chiquitos',
    department: 'Santa Cruz (Tierras Bajas)',
    altitude: '400 m',
    x: 94,
    y: 66,
    regionalX: 70,
    regionalY: 45,
    biomeType: 'selva',
    biomeEmoji: '🍒',
    color: '#ec4899',
  },
];

interface AndeanWorldMapSMB3Props {
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectRecipeForKitchen?: (recipeId: string) => void;
  onSwitchToGeographicMap?: (zoneId?: EcologicalWorldId, markerId?: string) => void;
  targetWorldNumber?: number;
  targetSectorId?: string;
}

export const AndeanWorldMapSMB3: React.FC<AndeanWorldMapSMB3Props> = ({
  onNavigateTab,
  onSelectRecipeForKitchen,
  onSwitchToGeographicMap,
  targetWorldNumber,
  targetSectorId,
}) => {
  const {
    state,
    currentSectorId,
    setCurrentSectorId,
    markSectorExplored,
    markProductDiscovered,
  } = useNutritionGame();

  const [soundEnabled, setSoundEnabled] = useState<boolean>(retroAudio.isEnabled());
  const [inspectingProduct, setInspectingProduct] = useState<SectorProduct | null>(null);
  const [showSectorQuizModal, setShowSectorQuizModal] = useState<ExplorationSector | null>(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isAvatarSelectionModalOpen, setIsAvatarSelectionModalOpen] = useState<boolean>(false);
  const [selectedDetailSuperfood, setSelectedDetailSuperfood] = useState<AndeanIngredient | null>(null);
  const [collectedFeedback, setCollectedFeedback] = useState<Record<string, boolean>>({});
  const [viewFilterWorld, setViewFilterWorld] = useState<number | 'all'>('all');

  const mapBoardRef = useRef<HTMLDivElement>(null);

  // Active avatar
  const currentAvatar = useMemo(() => {
    return getAvatarById(state.avatarId || 'oso_jukumari');
  }, [state.avatarId]);

  // Explored sectors
  const exploredSectors = useMemo(() => {
    return state.exploredSectorIds || ['sector_uyuni_salina'];
  }, [state.exploredSectorIds]);

  // Discovered products
  const discoveredProducts = useMemo(() => {
    return state.discoveredProductIds || ['quinua_real'];
  }, [state.discoveredProductIds]);

  // Find all sectors flat list
  const allSectorsList = useMemo(() => {
    return BOLIVIAN_EXPLORATION_LEVELS.flatMap((lvl) => lvl.sectors);
  }, []);

  // Active sector data object
  const activeSector = useMemo(() => {
    const found = allSectorsList.find((s) => s.id === currentSectorId);
    return found || allSectorsList[0];
  }, [allSectorsList, currentSectorId]);

  // Active node def
  const activeNodeDef = useMemo(() => {
    return ANDEAN_MAP_NODES.find((n) => n.sectorId === activeSector.id) || ANDEAN_MAP_NODES[0];
  }, [activeSector.id]);

  // Active level data object
  const activeLevel = useMemo(() => {
    return (
      BOLIVIAN_EXPLORATION_LEVELS.find((lvl) => lvl.levelNumber === activeSector.levelNumber) ||
      BOLIVIAN_EXPLORATION_LEVELS[0]
    );
  }, [activeSector.levelNumber]);

  // Check if a node is accessible
  const isNodeAccessible = (node: MapNodeDef) => {
    // First sector is always open
    if (node.sectorNumber === 1) return true;
    // Already explored
    if (exploredSectors.includes(node.sectorId)) return true;
    // Previous sector was explored
    const prevNode = ANDEAN_MAP_NODES.find((n) => n.sectorNumber === node.sectorNumber - 1);
    if (prevNode && exploredSectors.includes(prevNode.sectorId)) return true;
    // Or required XP reached for that level
    const lvl = BOLIVIAN_EXPLORATION_LEVELS.find((l) => l.levelNumber === node.levelNumber);
    if (lvl && state.xp >= lvl.requiredXp) return true;
    return false;
  };

  // Move avatar to node
  const handleSelectNode = (node: MapNodeDef) => {
    if (!isNodeAccessible(node)) {
      retroAudio.playLockedSound();
      return;
    }

    if (node.sectorId !== currentSectorId) {
      retroAudio.playStepSound();
      setCurrentSectorId(node.sectorId);
    } else {
      retroAudio.playStageEnterSound();
    }
  };

  // Step directional navigation
  const handleStepPrev = () => {
    const currentIndex = ANDEAN_MAP_NODES.findIndex((n) => n.sectorId === currentSectorId);
    if (currentIndex > 0) {
      const prevNode = ANDEAN_MAP_NODES[currentIndex - 1];
      handleSelectNode(prevNode);
    }
  };

  const handleStepNext = () => {
    const currentIndex = ANDEAN_MAP_NODES.findIndex((n) => n.sectorId === currentSectorId);
    if (currentIndex < ANDEAN_MAP_NODES.length - 1) {
      const nextNode = ANDEAN_MAP_NODES[currentIndex + 1];
      handleSelectNode(nextNode);
    }
  };

  // Keyboard navigation (Left, Right arrows, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepNext();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        retroAudio.playStageEnterSound();
        handleStartSectorQuiz(activeSector);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSectorId, activeSector]);

  // Toggle sound
  const handleToggleSound = () => {
    const next = retroAudio.toggleSound();
    setSoundEnabled(next);
  };

  // Collect grams
  const handleCollectProduct = (prod: SectorProduct) => {
    retroAudio.playCollectSound();
    markProductDiscovered(prod.ingredientId, prod.pantryRewardGrams, prod.xpReward);
    setCollectedFeedback((prev) => ({ ...prev, [prod.ingredientId]: true }));
    setTimeout(() => {
      setCollectedFeedback((prev) => ({ ...prev, [prod.ingredientId]: false }));
    }, 2500);
  };

  // Quiz trivia
  const handleStartSectorQuiz = (sector: ExplorationSector) => {
    setShowSectorQuizModal(sector);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    retroAudio.playStageEnterSound();
  };

  const handleAnswerQuiz = () => {
    if (selectedQuizOption === null || !showSectorQuizModal) return;
    setQuizSubmitted(true);
    if (selectedQuizOption === showSectorQuizModal.triviaChallenge.correctIndex) {
      retroAudio.playSuccessSound();
      markSectorExplored(showSectorQuizModal.id, showSectorQuizModal.xpCompletionReward);
      recordQuestAction('explore');
      recordQuestAction('trivia');
    } else {
      retroAudio.playLockedSound();
    }
  };

  // Filtered nodes for the map
  const visibleNodes = useMemo(() => {
    if (viewFilterWorld === 'all') return ANDEAN_MAP_NODES;
    return ANDEAN_MAP_NODES.filter((n) => n.levelNumber === viewFilterWorld);
  }, [viewFilterWorld]);

  // Current avatar dialogue according to active sector
  const avatarDialogue = useMemo(() => {
    const isCompleted = exploredSectors.includes(activeSector.id);
    if (isCompleted) {
      return `¡Conquistamos este sector! Recuerda que sus superalimentos protegen nuestro organismo contra la hipoxia y el desgaste celular.`;
    }
    return `¡Hemos llegado a ${activeSector.name}! Examina sus superalimentos nativos para enriquecer tu alacena y supera la trivia para certificar tu conquista.`;
  }, [activeSector, exploredSectors]);

  return (
    <div id="andean-adventure-world-map" className="space-y-6 pb-12">
      {/* RETRO ARCADE HUD HEADER (AVENTURA ANDINA & MAPA DE SUPERALIMENTOS) */}
      <section
        id="adventure-hud"
        className="rounded-3xl bg-[#0e0a08] border-2 border-amber-600/40 p-4 sm:p-5 shadow-2xl relative overflow-hidden"
      >
        {/* Subtle Aguayo top stripe */}
        <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pt-1">
          {/* World & Location Indicator */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Active Avatar Head with Bobbing Animation */}
            <div
              onClick={() => setIsAvatarSelectionModalOpen(true)}
              className="relative cursor-pointer group shrink-0"
              title="Haz clic para ver y escoger avatar en cuerpo entero"
            >
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[2px] bg-gradient-to-tr ${currentAvatar.accentBorder} shadow-lg ring-2 ring-amber-500/50 group-hover:scale-105 transition duration-200`}
              >
                <img
                  src={currentAvatar.imageUrl}
                  alt={currentAvatar.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-2xl object-cover bg-[#0a0706]"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 bg-amber-500 text-[#0f0c0b] text-[9px] font-black px-1.5 py-0.5 rounded-full shadow border border-[#0f0c0b] uppercase font-mono">
                TÚ
              </span>
            </div>

            {/* Game Title and Sector Tracker */}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-amber-500 text-black text-[10px] font-black uppercase px-2 py-0.5 rounded font-mono tracking-wider shadow-sm flex items-center gap-1.5">
                  <EcologicalWorldIcon
                    world={activeSector.levelNumber === 1 ? 'altiplano' : activeSector.levelNumber === 2 ? 'valles' : 'amazonia'}
                    size={14}
                    glow={false}
                  />
                  <span>MUNDO {activeSector.levelNumber}</span>
                </span>
                <span className="text-amber-400 font-bold text-xs uppercase font-mono tracking-wider">
                  {activeLevel.region}
                </span>
                <span className="text-[11px] text-stone-400 font-mono">
                  ({activeSector.altitude})
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-stone-100 font-display mt-0.5">
                {activeSector.name}
              </h2>
              <div className="text-xs text-stone-400 flex items-center gap-2 mt-0.5">
                <span className="font-mono text-amber-300">
                  Sector {activeSector.sectorNumber} / 8
                </span>
                <span>•</span>
                <span className="text-emerald-400 font-mono">
                  {exploredSectors.length} conquistados
                </span>
              </div>
            </div>
          </div>

          {/* Retro HUD Metrics & Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:w-auto justify-between lg:justify-end">
            {/* XP Score Counter */}
            <div className="rounded-xl bg-[#17110e] border border-[#2e2119] px-3 py-1.5 text-center">
              <div className="text-[9px] text-stone-400 uppercase font-mono font-bold tracking-wider">
                SCORE XP
              </div>
              <div className="text-sm sm:text-base font-black text-amber-400 font-mono tracking-widest">
                {String(state.xp).padStart(6, '0')}
              </div>
            </div>

            {/* Altitude Gauge */}
            <div className="rounded-xl bg-[#17110e] border border-[#2e2119] px-3 py-1.5 text-center">
              <div className="text-[9px] text-stone-400 uppercase font-mono font-bold tracking-wider">
                ALTURA
              </div>
              <div className="text-sm sm:text-base font-black text-cyan-300 font-mono">
                {activeSector.altitude.split(' ')[0]} m
              </div>
            </div>

            {/* Sound Toggle Button */}
            <button
              onClick={handleToggleSound}
              className={`p-2.5 rounded-xl border transition flex items-center justify-center ${
                soundEnabled
                  ? 'bg-amber-950/60 border-amber-500/50 text-amber-300 hover:bg-amber-900/80'
                  : 'bg-[#18120f] border-[#2e2119] text-stone-500 hover:text-stone-300'
              }`}
              title={soundEnabled ? 'Silenciar Efectos Retro' : 'Activar Sonidos 8-bit'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Switch to Bolivia Geographic Map */}
            {onSwitchToGeographicMap && (
              <button
                onClick={() => {
                  const targetZone: EcologicalWorldId =
                    viewFilterWorld === 1
                      ? 'altiplano'
                      : viewFilterWorld === 2
                      ? 'valles'
                      : viewFilterWorld === 3
                      ? 'yungas'
                      : viewFilterWorld === 4
                      ? 'amazonia'
                      : activeSector.worldKey;
                  onSwitchToGeographicMap(targetZone, activeSector.id);
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 border border-emerald-500/50 text-emerald-100 hover:text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
                title="Ver Cartografía Biocultural y distribución real en Bolivia"
              >
                <Compass className="w-3.5 h-3.5 text-emerald-300" />
                <span>Mapa Geográfico</span>
              </button>
            )}
          </div>
        </div>

        {/* INTUITIVE GAME LOOP BAR (Orientado a todas las edades) */}
        <div className="mt-4 pt-3 border-t border-stone-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div className="p-2 rounded-xl bg-amber-950/25 border border-amber-500/20 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-black text-[10px] flex items-center justify-center shrink-0">1</span>
            <div className="truncate">
              <span className="font-bold text-amber-300 block truncate">1. Avatar Activo</span>
              <span className="text-[10px] text-stone-400 truncate block">{currentAvatar.name}</span>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-[#14100e] border border-stone-800 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-stone-700 text-stone-200 font-black text-[10px] flex items-center justify-center shrink-0">2</span>
            <div className="truncate">
              <span className="font-bold text-stone-200 block truncate">2. Explora Áreas</span>
              <span className="text-[10px] text-emerald-400 truncate block">{activeSector.name}</span>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-[#14100e] border border-stone-800 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-stone-700 text-stone-200 font-black text-[10px] flex items-center justify-center shrink-0">3</span>
            <div className="truncate">
              <span className="font-bold text-stone-200 block truncate">3. Superalimentos</span>
              <span className="text-[10px] text-amber-300 truncate block">{activeSector.products[0]?.name || 'Descubrir'}</span>
            </div>
          </div>

          <div
            onClick={() => handleStartSectorQuiz(activeSector)}
            className="p-2 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center gap-2 cursor-pointer hover:bg-rose-900/40 transition"
          >
            <span className="w-5 h-5 rounded-full bg-rose-500 text-white font-black text-[10px] flex items-center justify-center shrink-0">4</span>
            <div className="truncate">
              <span className="font-bold text-rose-300 block truncate">4. Trivia Extra XP</span>
              <span className="text-[10px] text-rose-200 truncate block">¡+{activeSector.xpCompletionReward} XP!</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORLD / REGION VIEW FILTER BAR (SMB3 WORLDS 1-4 & TRAVESIA COMPLETA) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-[#140f0c] p-2.5 rounded-2xl border border-stone-800/80 shadow-md">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
          <button
            onClick={() => {
              setViewFilterWorld('all');
              retroAudio.playStepSound();
            }}
            className={`px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider font-mono text-[11px] transition shrink-0 cursor-pointer ${
              viewFilterWorld === 'all'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-950/40 ring-2 ring-amber-400/40'
                : 'bg-[#18120f] text-stone-400 hover:text-stone-200 border border-[#2b201a]'
            }`}
          >
            🗺️ Travesía Completa (8 Sectores)
          </button>
          {BOLIVIAN_EXPLORATION_LEVELS.map((lvl) => {
            const isSelected = viewFilterWorld === lvl.levelNumber;
            const worldKey = lvl.worldKey;
            return (
              <button
                key={lvl.levelNumber}
                onClick={() => {
                  setViewFilterWorld(lvl.levelNumber);
                  retroAudio.playStepSound();
                  // Select first sector of this world
                  if (lvl.sectors[0]) {
                    setCurrentSectorId(lvl.sectors[0].id);
                  }
                }}
                className={`px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider font-mono text-[11px] transition shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                  isSelected
                    ? 'bg-amber-500 text-black border-amber-400 shadow-md shadow-amber-950/40 ring-2 ring-amber-400/40'
                    : 'bg-[#18120f] text-stone-300 hover:text-white border-[#2b201a] hover:border-amber-500/40'
                }`}
              >
                <EcologicalWorldIcon world={worldKey} size={16} glow={isSelected} />
                <span>Mundo {lvl.levelNumber}: {lvl.worldName}</span>
              </button>
            );
          })}
        </div>

        {/* Action Link: Switch directly to Geographic Map */}
        <div className="flex items-center gap-2 shrink-0">
          {onSwitchToGeographicMap && (
            <button
              onClick={() => {
                retroAudio.playStepSound();
                if (viewFilterWorld === 'all') {
                  onSwitchToGeographicMap();
                } else {
                  const targetLvl = BOLIVIAN_EXPLORATION_LEVELS.find((l) => l.levelNumber === viewFilterWorld);
                  onSwitchToGeographicMap(targetLvl?.worldKey || 'altiplano');
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-500/40 text-emerald-300 hover:text-emerald-100 text-[11px] font-bold font-mono tracking-wide flex items-center gap-1.5 shadow-sm transition active:scale-95 cursor-pointer"
              title="Ver esta región en el Mapa Geográfico de Bolivia con zoom"
            >
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {viewFilterWorld === 'all'
                  ? 'Ver Mapa Geográfico General 🗺️'
                  : `Ver ${
                      viewFilterWorld === 1
                        ? 'Altiplano'
                        : viewFilterWorld === 2
                        ? 'Valles'
                        : viewFilterWorld === 3
                        ? 'Yungas'
                        : 'Amazonía'
                    } en Mapa Geográfico 🗺️`}
              </span>
            </button>
          )}

          {/* Keyboard hint */}
          <div className="hidden xl:flex items-center gap-1 text-stone-400 text-[10px] font-mono">
            <kbd className="px-1 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-300">
              ◀
            </kbd>
            <kbd className="px-1 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-300">
              ▶
            </kbd>
          </div>
        </div>
      </div>

      {/* REGIONAL / WORLD BANNER WHEN VIEWING A SPECIFIC WORLD */}
      {viewFilterWorld !== 'all' && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#1a120e] via-[#201611] to-[#140f0d] border border-amber-500/30 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-black/40 border border-amber-500/30">
              <EcologicalWorldIcon
                world={
                  viewFilterWorld === 1
                    ? 'altiplano'
                    : viewFilterWorld === 2
                    ? 'valles'
                    : viewFilterWorld === 3
                    ? 'yungas'
                    : 'amazonia'
                }
                size={26}
                glow={true}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-amber-300 font-display uppercase tracking-wide">
                  {viewFilterWorld === 1
                    ? 'Mundo 1: Altiplano & Salares'
                    : viewFilterWorld === 2
                    ? 'Mundo 2: Valles Interandinos'
                    : viewFilterWorld === 3
                    ? 'Mundo 3: Yungas & Ceja de Selva'
                    : 'Mundo 4: Amazonía & Tierras Bajas'}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold">
                  {viewFilterWorld === 1
                    ? '3.600 - 4.500 msnm'
                    : viewFilterWorld === 2
                    ? '1.800 - 3.200 msnm'
                    : viewFilterWorld === 3
                    ? '800 - 2.500 msnm'
                    : '130 - 800 msnm'}
                </span>
              </div>
              <p className="text-[11px] text-stone-300">
                {viewFilterWorld === 1
                  ? 'Desierto blanco de Uyuni, cordilleras nevadas y el Lago Sagrado Titikaka.'
                  : viewFilterWorld === 2
                  ? 'Quebradas fértiles, andenes prehispánicos y cañones rojizos de Cinti.'
                  : viewFilterWorld === 3
                  ? 'Bosques nublados de niebla perpetua, cascadas y cafetales de Coroico y Chapare.'
                  : 'Selva alta de castañales gigantes de Manuripi y los fértiles llanos de Chiquitos.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-stone-400 font-mono">
              2 Sectores en esta región:
            </span>
            <div className="flex items-center gap-1.5">
              {ANDEAN_MAP_NODES.filter((n) => n.levelNumber === viewFilterWorld).map((n) => (
                <button
                  key={n.sectorId}
                  onClick={() => {
                    setCurrentSectorId(n.sectorId);
                    retroAudio.playStepSound();
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition cursor-pointer border ${
                    currentSectorId === n.sectorId
                      ? 'bg-amber-400 text-black border-yellow-300 shadow-sm'
                      : 'bg-black/60 text-stone-300 border-stone-700 hover:border-amber-400'
                  }`}
                >
                  {n.sectorNumber}. {n.shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EL TABLERO DE AVENTURA ANDINA & SUPERALIMENTOS */}
      <div
        ref={mapBoardRef}
        id="adventure-andean-board"
        className="relative w-full rounded-3xl bg-[#0c0806] border-4 border-[#33241b] overflow-hidden shadow-2xl select-none"
        style={{ minHeight: '400px', aspectRatio: '16/9' }}
      >
        {/* Retro Canvas Background: Isometric Andean Ecosystem Pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* SCENIC BACKGROUND ILLUSTRATIONS ACCORDING TO VIEW MODE */}
        {viewFilterWorld === 'all' ? (
          /* Panorama across all 4 worlds */
          <>
            {/* Zone 1: Salar de Uyuni & Puna (Left, Pale Salt Flat & Volcano) */}
            <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-gradient-to-r from-amber-950/25 via-orange-950/10 to-transparent pointer-events-none">
              <div className="absolute top-4 left-4 text-[40px] opacity-20">🧂</div>
              <div className="absolute bottom-6 left-6 text-[32px] opacity-20">🌋</div>
              <div className="absolute top-1/2 left-3 -translate-y-1/2 text-[10px] font-mono font-bold text-amber-500/40 uppercase rotate-90 tracking-widest">
                Altiplano
              </div>
            </div>

            {/* Zone 2: Valles Interandinos */}
            <div className="absolute left-1/4 top-0 bottom-0 w-1/4 pointer-events-none bg-gradient-to-r from-emerald-950/15 to-transparent">
              <div className="absolute top-4 left-1/3 text-[38px] opacity-20">🏔️</div>
              <div className="absolute bottom-8 left-1/4 text-[36px] opacity-20">🌽</div>
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 text-[10px] font-mono font-bold text-emerald-500/40 uppercase rotate-90 tracking-widest">
                Valles
              </div>
            </div>

            {/* Zone 3: Yungas */}
            <div className="absolute left-2/4 top-0 bottom-0 w-1/4 bg-gradient-to-r from-cyan-950/20 to-transparent pointer-events-none">
              <div className="absolute top-6 left-1/3 text-[38px] opacity-20">🍃</div>
              <div className="absolute bottom-6 left-1/4 text-[34px] opacity-20">🌿</div>
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 text-[10px] font-mono font-bold text-cyan-500/40 uppercase rotate-90 tracking-widest">
                Yungas
              </div>
            </div>

            {/* Zone 4: Amazonía */}
            <div className="absolute right-0 top-0 bottom-0 w-1/4 bg-gradient-to-l from-emerald-950/35 to-transparent pointer-events-none">
              <div className="absolute top-8 right-6 text-[44px] opacity-25">🌴</div>
              <div className="absolute bottom-4 right-10 text-[36px] opacity-25">🦜</div>
              <div className="absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-mono font-bold text-emerald-500/40 uppercase -rotate-90 tracking-widest">
                Amazonía
              </div>
            </div>
          </>
        ) : viewFilterWorld === 1 ? (
          /* MUNDO 1: MAPA REGIONAL DEL ALTIPLANO */
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Tunupa Volcano and Sunset Glow */}
            <div className="absolute -top-10 left-10 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute top-6 left-10 text-[64px] opacity-20">🌋</div>
            <div className="absolute top-16 left-32 text-xs font-mono font-bold text-amber-400/50">
              Volcán Tunupa 5.321m
            </div>
            {/* Salar Hexagon Tessellation Accent */}
            <div className="absolute bottom-8 left-12 text-[56px] opacity-25">🧂</div>
            <div className="absolute bottom-16 left-32 text-xs font-mono font-bold text-amber-200/50">
              Salar de Uyuni • 10.582 km²
            </div>
            {/* Lake Titikaka & Totora Boat */}
            <div className="absolute top-6 right-16 text-[64px] opacity-25">🌊</div>
            <div className="absolute top-16 right-36 text-xs font-mono font-bold text-sky-400/60">
              Lago Titikaka • 3.812m
            </div>
            <div className="absolute bottom-10 right-20 text-[52px] opacity-25">⛵</div>
            <div className="absolute bottom-14 right-36 text-xs font-mono font-bold text-sky-300/50">
              Balsa de Totora & Tiwanaku
            </div>
          </div>
        ) : viewFilterWorld === 2 ? (
          /* MUNDO 2: MAPA REGIONAL DE LOS VALLES INTERANDINOS */
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-10 left-1/4 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />
            {/* Agricultural terraces */}
            <div className="absolute top-8 left-12 text-[60px] opacity-25">🌽</div>
            <div className="absolute top-16 left-32 text-xs font-mono font-bold text-emerald-400/60">
              Valle Alto de Mizque • Andenes
            </div>
            {/* Red canyons */}
            <div className="absolute top-8 right-16 text-[60px] opacity-25">🌶️</div>
            <div className="absolute top-16 right-36 text-xs font-mono font-bold text-rose-400/60">
              Cañones de Cinti & Padilla
            </div>
            <div className="absolute bottom-10 left-20 text-[48px] opacity-20">🌾</div>
            <div className="absolute bottom-8 right-24 text-[52px] opacity-20">🍷</div>
          </div>
        ) : viewFilterWorld === 3 ? (
          /* MUNDO 3: MAPA REGIONAL DE LOS YUNGAS */
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-10 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />
            {/* Cloud forest mist and waterfalls */}
            <div className="absolute top-8 left-12 text-[60px] opacity-25">🍃</div>
            <div className="absolute top-16 left-32 text-xs font-mono font-bold text-cyan-400/60">
              Bosques de Niebla • Coroico
            </div>
            <div className="absolute top-8 right-16 text-[60px] opacity-25">🌿</div>
            <div className="absolute top-16 right-36 text-xs font-mono font-bold text-emerald-400/60">
              Ceja de Selva • Chapare
            </div>
            <div className="absolute bottom-10 left-20 text-[52px] opacity-25">☕</div>
            <div className="absolute bottom-8 right-24 text-[52px] opacity-25">🍫</div>
          </div>
        ) : (
          /* MUNDO 4: MAPA REGIONAL DE LA AMAZONÍA */
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-10 right-1/4 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl" />
            {/* Giant castaña trees and Amazon river */}
            <div className="absolute top-8 left-12 text-[60px] opacity-25">🌰</div>
            <div className="absolute top-16 left-32 text-xs font-mono font-bold text-emerald-400/60">
              Castañales de Manuripi • Riberalta
            </div>
            <div className="absolute top-8 right-16 text-[60px] opacity-25">🍒</div>
            <div className="absolute top-16 right-36 text-xs font-mono font-bold text-pink-400/60">
              Llanos de Chiquitos & Bosque Seco
            </div>
            <div className="absolute bottom-10 left-20 text-[52px] opacity-25">🦜</div>
            <div className="absolute bottom-8 right-24 text-[52px] opacity-25">🛶</div>
          </div>
        )}

        {/* SVG CONNECTING PATHS & STEPPING DOTS */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 560"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Glowing path filter */}
            <filter id="path-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Linear gradient for full trail */}
            <linearGradient id="trail-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="35%" stopColor="#38bdf8" />
              <stop offset="65%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {/* Draw connecting lines between consecutive nodes of current view */}
          {(() => {
            const currentNodes =
              viewFilterWorld === 'all'
                ? ANDEAN_MAP_NODES
                : ANDEAN_MAP_NODES.filter((n) => n.levelNumber === viewFilterWorld);

            return currentNodes.map((node, index) => {
              if (index === currentNodes.length - 1) return null;
              const nextNode = currentNodes[index + 1];
              const isCompleted = exploredSectors.includes(node.sectorId);
              const isNextCompleted = exploredSectors.includes(nextNode.sectorId);
              const isPathActive = isCompleted && isNextCompleted;

              const x1 = (viewFilterWorld === 'all' ? node.x : node.regionalX) * 10;
              const y1 = (viewFilterWorld === 'all' ? node.y : node.regionalY) * 5.6;
              const x2 = (viewFilterWorld === 'all' ? nextNode.x : nextNode.regionalX) * 10;
              const y2 = (viewFilterWorld === 'all' ? nextNode.y : nextNode.regionalY) * 5.6;

              // Curving S-curve path like SMB3 map
              const cx1 = x1 + (x2 - x1) * 0.5;
              const cy1 = y1;
              const cx2 = x1 + (x2 - x1) * 0.5;
              const cy2 = y2;
              const pathD = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;

              return (
                <g key={`path-${node.sectorId}-${nextNode.sectorId}`}>
                  {/* Thick background border */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#1c140f"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {/* Dashed stepping path line */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isPathActive ? '#f59e0b' : '#574134'}
                    strokeWidth="4"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                    filter={isPathActive ? 'url(#path-glow)' : undefined}
                    className={isPathActive ? 'animate-pulse' : ''}
                  />
                </g>
              );
            });
          })()}
        </svg>

        {/* MAP SECTOR NODES */}
        <div className="absolute inset-0">
          {(() => {
            const currentNodes =
              viewFilterWorld === 'all'
                ? ANDEAN_MAP_NODES
                : ANDEAN_MAP_NODES.filter((n) => n.levelNumber === viewFilterWorld);

            return currentNodes.map((node) => {
              const isCurrentNode = node.sectorId === currentSectorId;
              const isCompleted = exploredSectors.includes(node.sectorId);
              const isAccessible = isNodeAccessible(node);
              const nodeX = viewFilterWorld === 'all' ? node.x : node.regionalX;
              const nodeY = viewFilterWorld === 'all' ? node.y : node.regionalY;

              return (
                <div
                  key={node.sectorId}
                  style={{
                    left: `${nodeX}%`,
                    top: `${nodeY}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute z-20 transition-all duration-300 opacity-100"
                >
                  {/* Node Button / Tile */}
                  <button
                    id={`map-node-${node.sectorId}`}
                    onClick={() => handleSelectNode(node)}
                    disabled={!isAccessible}
                    className={`relative group flex flex-col items-center justify-center transition-transform duration-200 focus:outline-none ${
                      isAccessible ? 'cursor-pointer hover:scale-110 active:scale-95' : 'cursor-not-allowed'
                    }`}
                  >
                    {/* Outer Ring / Pulsing Halo for Current Node */}
                    {isCurrentNode && (
                      <motion.div
                        layoutId="active-node-halo"
                        className="absolute -inset-2.5 rounded-2xl bg-amber-400/20 border-2 border-amber-400 animate-ping pointer-events-none"
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}

                    {/* The Physical Node Block (Retro SMB3 style stage block) */}
                    <div
                      className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 flex flex-col items-center justify-center shadow-lg transition-all ${
                        isCurrentNode
                          ? 'bg-gradient-to-b from-amber-400 to-amber-600 border-yellow-200 text-black shadow-amber-500/40 ring-2 ring-amber-400'
                          : isCompleted
                          ? 'bg-[#192218] border-emerald-500/70 text-emerald-300 shadow-emerald-950/40'
                          : isAccessible
                          ? 'bg-[#221812] border-amber-500/50 text-amber-200 hover:border-amber-400 shadow-amber-950/40'
                          : 'bg-[#140e0b] border-stone-800 text-stone-600 shadow-none'
                      }`}
                    >
                      {/* Mini Ecological World Icon on node top-left */}
                      <span
                        className="absolute -top-1.5 -left-1.5 p-0.5 rounded-full bg-[#0c0806] border border-stone-700 shadow-xs"
                        title={node.name}
                      >
                        <EcologicalWorldIcon
                          world={node.worldKey}
                          size={12}
                          glow={isCurrentNode}
                        />
                      </span>

                      {/* Level Number or Lock Icon */}
                      {!isAccessible ? (
                        <Lock className="w-4 h-4 text-stone-600" />
                      ) : isCompleted ? (
                        <div className="flex flex-col items-center">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="text-[9px] font-black font-mono leading-none mt-0.5">
                            {node.sectorNumber}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center">
                          <span className="text-xs sm:text-sm font-black font-mono leading-none">
                            {node.sectorNumber}
                          </span>
                          <span className="text-[10px] leading-none mt-0.5">
                            {node.biomeEmoji}
                          </span>
                        </div>
                      )}

                      {/* Golden Star Banner if completed */}
                      {isCompleted && (
                        <span className="absolute -top-2 -right-1 text-xs">
                          ⭐
                        </span>
                      )}
                    </div>

                    {/* Stage Label Underneath */}
                    <div
                      className={`mt-1.5 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold whitespace-nowrap font-display transition-colors ${
                        isCurrentNode
                          ? 'bg-amber-500 text-black font-black shadow-md'
                          : 'bg-[#0e0a08]/90 text-stone-300 border border-[#2b2019]'
                      }`}
                    >
                      {node.shortName}
                    </div>
                  </button>

                  {/* THE AVATAR STANDING ON THIS NODE ("El avatar debe poseer seguirse en el juego") */}
                  {isCurrentNode && (
                    <motion.div
                      layoutId="player-avatar-marker"
                      className="absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-30"
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 24,
                      }}
                    >
                      {/* Speech Tag / Location indicator */}
                      <div className="bg-amber-400 text-black text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-full whitespace-nowrap shadow-md border border-amber-300 flex items-center gap-1">
                        <Footprints className="w-3 h-3 text-black" />
                        <span>{currentAvatar.name.split(' ')[0]}</span>
                      </div>

                      {/* Animated Bobbing Avatar Character */}
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="relative mt-1"
                      >
                        <div
                          className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full p-[2px] bg-gradient-to-tr ${currentAvatar.accentBorder} shadow-2xl ring-2 ring-amber-300/80`}
                        >
                          <img
                            src={currentAvatar.imageUrl}
                            alt={currentAvatar.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full rounded-full object-cover bg-black"
                          />
                        </div>
                        {/* Little bounce shadow */}
                        <motion.div
                          animate={{ scale: [1, 0.7, 1], opacity: [0.6, 0.3, 0.6] }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-8 h-1.5 bg-black/80 rounded-full mx-auto mt-0.5 filter blur-[1px]"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </div>
              );
            });
          })()}
        </div>

        {/* SMB3 MAP CONTROLLER / D-PAD BUTTONS (BOTTOM LEFT OVERLAY) */}
        <div className="absolute bottom-3 left-3 z-30 flex items-center gap-1.5 bg-[#120c09]/90 border border-amber-600/40 p-1.5 rounded-2xl backdrop-blur-sm shadow-xl">
          <button
            onClick={handleStepPrev}
            className="p-2 rounded-xl bg-[#221813] hover:bg-[#33241b] text-amber-300 font-bold text-xs flex items-center gap-1 border border-[#3d2c21] transition active:scale-95"
            title="Sector Anterior (Flecha Izquierda)"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <button
            onClick={handleStepNext}
            className="p-2 rounded-xl bg-[#221813] hover:bg-[#33241b] text-amber-300 font-bold text-xs flex items-center gap-1 border border-[#3d2c21] transition active:scale-95"
            title="Sector Siguiente (Flecha Derecha)"
          >
            <span className="hidden sm:inline">Avanzar</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* QUICK RE-CENTER ON AVATAR BUTTON (BOTTOM RIGHT OVERLAY) */}
        <div className="absolute bottom-3 right-3 z-30">
          <button
            onClick={() => {
              retroAudio.playStepSound();
              const el = document.getElementById(`map-node-${currentSectorId}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }
            }}
            className="px-3 py-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black font-mono flex items-center gap-1.5 shadow-xl transition active:scale-95"
            title="Centrar mapa en tu avatar actual"
          >
            <Target className="w-3.5 h-3.5" />
            <span>Mi Avatar 📍</span>
          </button>
        </div>
      </div>

      {/* ACTIVE STAGE ENCOUNTER PANEL (DISCOVERED AREA DETAILS) */}
      <section
        id="active-stage-encounter-card"
        className="rounded-3xl bg-[#140f0c] border border-amber-500/30 p-5 sm:p-7 shadow-2xl space-y-6"
      >
        {/* Companion Dialogue & Area Presentation */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-[#291e17]">
          <div className="flex items-start gap-4">
            {/* Full-Body Avatar Showcase in Stage Encounter */}
            <div
              onClick={() => setIsAvatarSelectionModalOpen(true)}
              className="shrink-0 cursor-pointer group p-1 rounded-2xl bg-[#0c0806] border border-amber-500/40 hover:border-amber-400 transition shadow-lg"
              title="Haz clic para ver o cambiar avatar en cuerpo entero"
            >
              <AndeanFullBodyAvatar
                avatarId={currentAvatar.id}
                size="sm"
                animated={true}
                showPedestal={false}
                showShadow={true}
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-amber-300 uppercase font-mono">
                  {currentAvatar.name} ({currentAvatar.archetype}) dice:
                </span>
                <span className="text-[10px] text-stone-400 bg-stone-900 px-2 py-0.5 rounded-full border border-stone-800">
                  {activeSector.department}
                </span>
                <EcologicalWorldBadge
                  world={activeSector.worldKey}
                  size="sm"
                  showAltitude={true}
                />
              </div>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-sans max-w-2xl">
                {avatarDialogue}
              </p>
            </div>
          </div>

          {/* Enter Stage Challenge / Trivia Button & Map View Button */}
          <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto shrink-0">
            {onSwitchToGeographicMap && (
              <button
                onClick={() => onSwitchToGeographicMap(activeSector.worldKey, activeSector.id)}
                className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-200 hover:text-white text-xs font-bold font-mono tracking-wide flex items-center justify-center gap-2 shadow-md transition active:scale-95 cursor-pointer"
                title="Ver este sector en el mapa geográfico de Bolivia"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Ver en Mapa Bolivia</span>
              </button>
            )}

            <button
              onClick={() => handleStartSectorQuiz(activeSector)}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-xs font-black uppercase font-mono tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition active:scale-95 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>
                {exploredSectors.includes(activeSector.id)
                  ? 'Repasar Reto (Trivia)'
                  : '¡Conquistar Sector!'}
              </span>
            </button>
          </div>
        </div>

        {/* Area Cultural History & Geographics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="md:col-span-2 rounded-2xl bg-[#0e0a08] border border-[#261c16] p-4 space-y-1.5">
            <div className="text-amber-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5" />
              <span>Historia & Ecosistema de {activeSector.name}</span>
            </div>
            <p className="text-stone-300 leading-relaxed text-xs">
              {activeSector.culturalHistory}
            </p>
            <div className="pt-2 text-[11px] text-stone-400 italic">
              <strong>Clima:</strong> {activeSector.climateAndBiome}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0e0a08] border border-[#261c16] p-4 space-y-2">
            <div className="text-cyan-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5" />
              <span>Rasgos del Terreno</span>
            </div>
            <div className="space-y-1 text-stone-300 text-[11px]">
              {activeSector.geographicalFeatures.map((f, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-amber-500">•</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Superfoods of This Discovered Area */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-stone-100 font-display">
                Superalimentos Descubiertos en este Sector ({activeSector.products.length})
              </h3>
            </div>
            <span className="text-[11px] text-amber-400 font-mono">
              Toca para recolectar o examinar propiedades
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeSector.products.map((product) => {
              const isDiscovered = discoveredProducts.includes(product.ingredientId);
              const isCollected = collectedFeedback[product.ingredientId];

              return (
                <div
                  key={product.ingredientId}
                  className="rounded-2xl bg-[#0d0907] border border-[#291e17] hover:border-amber-500/50 p-4 space-y-3 transition duration-150 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl shrink-0 p-2 rounded-2xl bg-[#17110e] border border-[#302319]">
                      {product.imageEmoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-950/80 text-amber-300 border border-amber-500/30">
                          {product.rarity}
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono italic truncate">
                          {product.scientificName}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-stone-100 font-display mt-0.5">
                        {product.name}
                      </h4>
                      <p className="text-xs text-stone-300 line-clamp-2 mt-1">
                        {product.properties.biologicalMechanism}
                      </p>
                    </div>
                  </div>

                  {/* Action buttons for product */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#211712]">
                    <button
                      onClick={() => setInspectingProduct(product)}
                      className="flex-1 min-w-[100px] py-2 px-2.5 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Propiedades</span>
                    </button>

                    <button
                      onClick={() => {
                        const fullIng = BOLIVIAN_SUPERFOODS.find((i) => i.id === product.ingredientId);
                        if (fullIng) setSelectedDetailSuperfood(fullIng);
                      }}
                      className="flex-1 min-w-[110px] py-2 px-2.5 rounded-xl bg-sky-950/60 hover:bg-sky-900/60 border border-sky-500/40 text-sky-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      title="Ver Ficha Científica Completa (Beneficios, Nutrición y Fuentes)"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Ficha Científica</span>
                    </button>

                    <button
                      onClick={() => handleCollectProduct(product)}
                      disabled={isCollected}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        isCollected
                          ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                          : 'bg-[#1a120e] hover:bg-[#281c15] border-[#38281d] text-stone-200'
                      }`}
                      title={`Recolectar +${product.pantryRewardGrams}g para tu Alacena Virtual`}
                    >
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isCollected ? '¡Recolectado!' : `+${product.pantryRewardGrams}g`}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCT PROPERTIES MODAL */}
      <AnimatePresence>
        {inspectingProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
          >
            <div className="relative w-full max-w-2xl rounded-3xl bg-[#161210] border border-amber-500/40 p-5 sm:p-7 shadow-2xl space-y-6 my-auto max-h-[90vh] overflow-y-auto">
              <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />

              {/* Header */}
              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2.5 rounded-2xl bg-[#0f0c0b] border border-amber-500/30">
                    {inspectingProduct.imageEmoji}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-950/80 text-amber-300 border border-amber-500/40">
                        {inspectingProduct.rarity}
                      </span>
                      <span className="text-xs text-stone-400 font-mono">
                        {inspectingProduct.nativeName}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-stone-100 font-display">
                      {inspectingProduct.name}
                    </h3>
                    <p className="text-xs text-stone-400 italic">
                      {inspectingProduct.scientificName}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setInspectingProduct(null)}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-[#261e19] transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Macronutrients */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-500" />
                  <span>Macronutrientes por 100g</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="rounded-2xl bg-[#0f0c0b] border border-[#2a2019] p-2.5">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">Proteína</div>
                    <div className="text-sm font-black text-rose-400">{inspectingProduct.properties.macros.protein}</div>
                  </div>
                  <div className="rounded-2xl bg-[#0f0c0b] border border-[#2a2019] p-2.5">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">Carbohidratos</div>
                    <div className="text-sm font-black text-amber-400">{inspectingProduct.properties.macros.carbs}</div>
                  </div>
                  <div className="rounded-2xl bg-[#0f0c0b] border border-[#2a2019] p-2.5">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">Grasas Buenas</div>
                    <div className="text-sm font-black text-emerald-400">{inspectingProduct.properties.macros.fats}</div>
                  </div>
                  <div className="rounded-2xl bg-[#0f0c0b] border border-[#2a2019] p-2.5">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">Fibra Dietaria</div>
                    <div className="text-sm font-black text-cyan-400">{inspectingProduct.properties.macros.fiber}</div>
                  </div>
                </div>
              </div>

              {/* Biological Mechanisms in Altitude */}
              <div className="rounded-2xl bg-[#1a1310] border border-amber-900/40 p-4 space-y-2">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wide flex items-center gap-1.5">
                  <Wind className="w-4 h-4 text-amber-400" />
                  <span>Adaptación a Altura & Hipoxia Celular</span>
                </div>
                <p className="text-xs text-stone-200 leading-relaxed">
                  {inspectingProduct.properties.altitudeAdaptation}
                </p>
                <div className="text-[11px] text-amber-200/90 pt-1 border-t border-amber-900/30">
                  <strong className="text-amber-300">Mecanismo Genético: </strong>
                  {inspectingProduct.properties.biologicalMechanism}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#2b211a]">
                <button
                  onClick={() => handleCollectProduct(inspectingProduct)}
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>Añadir +{inspectingProduct.pantryRewardGrams}g a mi Alacena</span>
                </button>

                <button
                  onClick={() => {
                    setInspectingProduct(null);
                    if (onSelectRecipeForKitchen) {
                      onSelectRecipeForKitchen(inspectingProduct.ingredientId);
                    }
                    onNavigateTab('kitchen');
                  }}
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-md"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Cocinar con este Ingrediente</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* SECTOR TRIVIA & CERTIFICATION MODAL */}
      <AnimatePresence>
        {showSectorQuizModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
          >
            <div className="relative w-full max-w-xl rounded-3xl bg-[#171310] border border-amber-500/50 p-5 sm:p-7 shadow-2xl space-y-6 my-auto">
              <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-600 to-rose-600 flex items-center justify-center text-white shadow-md">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                      Desafío de Sabiduría Andina
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-stone-100 font-display">
                      {showSectorQuizModal.name}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setShowSectorQuizModal(null)}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-[#261f1a] transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Question */}
              <div className="rounded-2xl bg-[#0f0c0a] border border-[#2b211a] p-4 text-sm font-semibold text-stone-100 leading-relaxed">
                {showSectorQuizModal.triviaChallenge.question}
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {showSectorQuizModal.triviaChallenge.options.map((opt, idx) => {
                  const isSelected = selectedQuizOption === idx;
                  const isCorrect = idx === showSectorQuizModal.triviaChallenge.correctIndex;
                  let optionStyles = 'bg-[#120e0c] border-[#292019] text-stone-300 hover:bg-[#1c1512]';

                  if (quizSubmitted) {
                    if (isCorrect) {
                      optionStyles = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isSelected && !isCorrect) {
                      optionStyles = 'bg-rose-950/80 border-rose-500 text-rose-200';
                    }
                  } else if (isSelected) {
                    optionStyles = 'bg-amber-950/80 border-amber-500 text-amber-200 shadow-sm';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={quizSubmitted}
                      onClick={() => setSelectedQuizOption(idx)}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm leading-snug transition flex items-start gap-3 ${optionStyles}`}
                    >
                      <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border border-current">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback after submission */}
              {quizSubmitted && (
                <div
                  className={`rounded-2xl p-4 text-xs space-y-1.5 border ${
                    selectedQuizOption === showSectorQuizModal.triviaChallenge.correctIndex
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  }`}
                >
                  <div className="font-bold text-sm">
                    {selectedQuizOption === showSectorQuizModal.triviaChallenge.correctIndex
                      ? '¡Excelente! Territorio Conquistado (+XP)'
                      : 'Casi lo logras. Revisa la explicación:'}
                  </div>
                  <p className="leading-relaxed">
                    {showSectorQuizModal.triviaChallenge.explanation}
                  </p>
                  <div className="text-[11px] text-amber-300/90 pt-1 font-mono">
                    💡 {showSectorQuizModal.triviaChallenge.biologicalInsight}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#261e18]">
                {quizSubmitted && selectedQuizOption === showSectorQuizModal.triviaChallenge.correctIndex && (
                  <RewardedAdRewardButton
                    baseXP={showSectorQuizModal.xpCompletionReward || 120}
                    contextTitle={`Sector: ${showSectorQuizModal.name}`}
                  />
                )}
                {!quizSubmitted ? (
                  <button
                    disabled={selectedQuizOption === null}
                    onClick={handleAnswerQuiz}
                    className="w-full sm:w-auto py-2.5 px-6 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition"
                  >
                    Confirmar Respuesta
                  </button>
                ) : (
                  <button
                    onClick={() => setShowSectorQuizModal(null)}
                    className="w-full sm:w-auto py-2.5 px-6 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold text-xs transition"
                  >
                    Cerrar y Continuar Expedición
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AndeanProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* Full-Body Avatar Selection Modal */}
      <AvatarSelectionModal
        isOpen={isAvatarSelectionModalOpen}
        onClose={() => setIsAvatarSelectionModalOpen(false)}
      />

      {/* Superfood Scientific 5-Level Detail Modal */}
      <SuperfoodDetailModal
        ingredient={selectedDetailSuperfood}
        isOpen={selectedDetailSuperfood !== null}
        onClose={() => setSelectedDetailSuperfood(null)}
      />
    </div>
  );
};
