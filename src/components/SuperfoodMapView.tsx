import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mountain,
  Layers,
  MapPin,
  Compass,
  Search,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Info,
  Wind,
  Sun,
  Droplets,
  X,
  ArrowUpRight,
  Maximize2,
  Check,
  Award,
  Gamepad2,
  Footprints,
  Play,
  Pause,
  RotateCcw,
  Navigation,
  Eye,
  ZoomIn,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { AndeanIngredient } from '../types/nutrition';
import { getAvatarById } from '../data/andeanAvatars';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import {
  BIOME_DEFINITIONS,
  SUPERFOOD_MAP_MARKERS,
  EcologicalBiome,
  SuperfoodMapMarker,
  BOLIVIA_EXPLORATION_ZONES,
  ExplorationZoneId,
  ExplorationZone,
  normalizeMapIngredientId,
} from '../data/superfoodMapData';
import { SuperfoodDetailModal } from './SuperfoodDetailModal';
import { UnifiedProductCardCascade } from './UnifiedProductCardCascade';
import {
  WorldAmazoniaIcon,
  WorldVallesIcon,
  WorldAltiplanoIcon,
  EcologicalWorldBadge,
} from './icons/EcologicalWorldIcons';

export const SECTOR_GEOGRAPHIC_COORDS: Record<
  string,
  { x: number; y: number; name: string; department: string; sectorId: string }
> = {
  sector_uyuni_salina: {
    x: 220,
    y: 510,
    name: 'Salar de Uyuni',
    department: 'Potosí',
    sectorId: 'sector_uyuni_salina',
  },
  sector_oruro_poopo: {
    x: 235,
    y: 440,
    name: 'Meseta Oruro & Poopó',
    department: 'Oruro',
    sectorId: 'sector_oruro_poopo',
  },
  sector_apolobamba: {
    x: 180,
    y: 210,
    name: 'Cordillera Apolobamba',
    department: 'La Paz',
    sectorId: 'sector_apolobamba',
  },
  sector_titikaka: {
    x: 195,
    y: 265,
    name: 'Lago Titikaka',
    department: 'La Paz',
    sectorId: 'sector_titikaka',
  },
  sector_valle_alto: {
    x: 360,
    y: 380,
    name: 'Valle Alto',
    department: 'Cochabamba',
    sectorId: 'sector_valle_alto',
  },
  sector_cinti_padilla: {
    x: 390,
    y: 530,
    name: 'Cañones de Cinti',
    department: 'Chuquisaca',
    sectorId: 'sector_cinti_padilla',
  },
  sector_coroico_yungas: {
    x: 270,
    y: 240,
    name: 'Coroico Yungas',
    department: 'La Paz',
    sectorId: 'sector_coroico_yungas',
  },
  sector_chapare_tropico: {
    x: 390,
    y: 290,
    name: 'Chapare Trópico',
    department: 'Cochabamba',
    sectorId: 'sector_chapare_tropico',
  },
};

export const INGREDIENT_TO_SECTOR_MAP: Record<string, string> = {
  // Altiplano (Piso 3)
  quinua_real: 'sector_uyuni_salina',
  quinoa_real: 'sector_uyuni_salina',
  chuno_tunta: 'sector_uyuni_salina',
  chuno: 'sector_uyuni_salina',
  canahua: 'sector_oruro_poopo',
  haba_seca: 'sector_oruro_poopo',
  maca_andina: 'sector_titikaka',
  totora: 'sector_titikaka',
  papa_huaycha: 'sector_titikaka',
  oca_andina: 'sector_titikaka',
  muna_khoa: 'sector_apolobamba',
  muna_andina: 'sector_apolobamba',
  muña: 'sector_apolobamba',
  tarwi_chocho: 'sector_apolobamba',
  tarwi: 'sector_apolobamba',

  // Valles (Piso 2)
  amaranto_kiwicha: 'sector_valle_alto',
  amaranto: 'sector_valle_alto',
  kiwicha_amaranto: 'sector_valle_alto',
  choclo_valle: 'sector_valle_alto',
  aji_nativo_padilla: 'sector_cinti_padilla',
  aji_locoto: 'sector_cinti_padilla',
  aji_cumbaro: 'sector_cinti_padilla',
  mani_criollo: 'sector_cinti_padilla',
  mani_chiquitano: 'sector_cinti_padilla',
  camote_morado: 'sector_cinti_padilla',
  wakataya_huacatay: 'sector_valle_alto',
  huacatay: 'sector_valle_alto',
  chirimoya_valle: 'sector_valle_alto',
  chirimoya: 'sector_valle_alto',
  tumbo_andino: 'sector_valle_alto',
  tumbo: 'sector_valle_alto',
  tumbo_costeno: 'sector_valle_alto',

  // Yungas & Amazonía (Piso 1)
  yacon_boliviano: 'sector_coroico_yungas',
  yacon: 'sector_coroico_yungas',
  cacao_silvestre: 'sector_coroico_yungas',
  copoazu_amazonico: 'sector_chapare_tropico',
  copoazu: 'sector_chapare_tropico',
  camu_camu_boliviano: 'sector_chapare_tropico',
  camu_camu: 'sector_chapare_tropico',
  achachairu: 'sector_chapare_tropico',
  castana_amazonica: 'sector_chapare_tropico',
  castana_bolivia: 'sector_chapare_tropico',
  chia_chiquitana: 'sector_chapare_tropico',
  chia_chiquitania: 'sector_chapare_tropico',
  maracuya_yungas: 'sector_coroico_yungas',
  walusa: 'sector_coroico_yungas',
  asai_boliviano: 'sector_chapare_tropico',
  yuca_amazonica: 'sector_chapare_tropico',
};

interface SuperfoodMapViewProps {
  onSelectIngredientForCooking?: (ingredientId: string) => void;
  onNavigateToPantry?: (ingredientId?: string) => void;
  onSwitchToSMB3Game?: (worldNumber?: number, sectorId?: string) => void;
  initialViewMode?: 'map' | 'elevation';
  hideHeroHeader?: boolean;
  initialZone?: ExplorationZoneId;
  initialMarkerId?: string;
}

export const SuperfoodMapView: React.FC<SuperfoodMapViewProps> = ({
  onSelectIngredientForCooking,
  onNavigateToPantry,
  onSwitchToSMB3Game,
  initialViewMode = 'map',
  hideHeroHeader = false,
  initialZone,
  initialMarkerId,
}) => {
  const {
    state,
    allIngredients,
    modifyPantryStock,
    currentSectorId,
    setCurrentSectorId,
  } = useNutritionGame();

  const [selectedBiome, setSelectedBiome] = useState<EcologicalBiome>('todos');
  const [selectedMarkerId, setSelectedMarkerId] = useState<string>(initialMarkerId || 'quinoa_real');
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'map' | 'elevation'>(initialViewMode);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [modalIngredient, setModalIngredient] = useState<AndeanIngredient | null>(null);
  const [isScientificSheetOpen, setIsScientificSheetOpen] = useState(false);
  const [scientificSheetFoodId, setScientificSheetFoodId] = useState<string | null>(null);

  // 4-Zone Bolivia Exploration Mode
  // null = General Bolivia Overview (viewBox 0 0 860 760)
  // 'altiplano' | 'valles' | 'yungas' | 'amazonia' = Zoomed exploration mode for that area
  const [explorationZone, setExplorationZone] = useState<ExplorationZoneId | null>(initialZone || null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isAutoTouring, setIsAutoTouring] = useState<boolean>(false);

  // Sync initialZone or initialMarkerId if changed by parent
  useEffect(() => {
    if (initialZone !== undefined) {
      setExplorationZone(initialZone);
    }
  }, [initialZone]);

  useEffect(() => {
    if (initialMarkerId) {
      setSelectedMarkerId(initialMarkerId);
    }
  }, [initialMarkerId]);

  // Cartographic subtle textile backdrop
  const textileOpacity = 0.35;

  const currentAvatar = useMemo(() => {
    return getAvatarById(state.avatarId || 'oso_jukumari');
  }, [state.avatarId]);

  const avatarCoords = useMemo(() => {
    return SECTOR_GEOGRAPHIC_COORDS[currentSectorId || 'sector_uyuni_salina'] || SECTOR_GEOGRAPHIC_COORDS.sector_uyuni_salina;
  }, [currentSectorId]);

  // Map markers enriched with live ingredients data
  const enrichedMarkers = useMemo(() => {
    return SUPERFOOD_MAP_MARKERS.map((marker) => {
      const ingredient = allIngredients.find((ing) => ing.id === marker.ingredientId);
      const isUnlocked = state.unlockedIngredients.includes(marker.ingredientId);
      const stock = state.pantryStock[marker.ingredientId] ?? 0;
      return {
        ...marker,
        ingredient,
        isUnlocked,
        stock,
      };
    });
  }, [allIngredients, state.unlockedIngredients, state.pantryStock]);

  // Active Zone Data
  const currentZoneData = useMemo(() => {
    return explorationZone ? BOLIVIA_EXPLORATION_ZONES[explorationZone] : null;
  }, [explorationZone]);

  // Ordered superfoods along the trail in current exploration zone
  const currentZoneFoods = useMemo(() => {
    if (!currentZoneData) return [];
    return currentZoneData.superfoodIds
      .map((id) => enrichedMarkers.find((m) => m.ingredientId === id))
      .filter((m): m is (typeof enrichedMarkers)[0] => Boolean(m));
  }, [currentZoneData, enrichedMarkers]);

  // Filter markers based on selected biome, exploration mode, and search query
  const filteredMarkers = useMemo(() => {
    return enrichedMarkers.filter((marker) => {
      const matchesBiome =
        selectedBiome === 'todos' || marker.biome === selectedBiome;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        marker.name.toLowerCase().includes(query) ||
        marker.commonName.toLowerCase().includes(query) ||
        marker.department.toLowerCase().includes(query) ||
        marker.specificLocation.toLowerCase().includes(query) ||
        (marker.quechuaAymaraName && marker.quechuaAymaraName.toLowerCase().includes(query));

      return matchesBiome && matchesSearch;
    });
  }, [enrichedMarkers, selectedBiome, searchQuery]);

  // Active selected marker
  const activeMarker = useMemo(() => {
    return (
      enrichedMarkers.find((m) => m.ingredientId === selectedMarkerId) ||
      enrichedMarkers[0]
    );
  }, [enrichedMarkers, selectedMarkerId]);

  // Active Biome Definition
  const activeBiomeDef = BIOME_DEFINITIONS[selectedBiome] || BIOME_DEFINITIONS.todos;

  // Dynamic SVG ViewBox: zooms smoothly to zone when entering exploration mode
  const currentViewBox = useMemo(() => {
    if (!explorationZone) {
      return '0 0 860 760';
    }
    const zone = BOLIVIA_EXPLORATION_ZONES[explorationZone];
    return `${zone.viewBox.x} ${zone.viewBox.y} ${zone.viewBox.w} ${zone.viewBox.h}`;
  }, [explorationZone]);

  // Active avatar geographic position (in exploration mode, avatar walks to active food)
  const activeAvatarPosition = useMemo(() => {
    if (explorationZone && currentZoneFoods.length > 0) {
      const activeFood = currentZoneFoods[activeStepIndex] || activeMarker;
      return {
        x: activeFood.coords.x,
        y: activeFood.coords.y,
        name: activeFood.commonName,
        department: activeFood.department,
      };
    }
    return {
      x: activeMarker?.coords.x || avatarCoords.x,
      y: activeMarker?.coords.y || avatarCoords.y,
      name: activeMarker?.commonName || avatarCoords.name,
      department: activeMarker?.department || avatarCoords.department,
    };
  }, [explorationZone, currentZoneFoods, activeStepIndex, activeMarker, avatarCoords]);

  // Enter exploration mode for an area of interest
  const handleEnterZone = (zoneId: ExplorationZoneId) => {
    const zone = BOLIVIA_EXPLORATION_ZONES[zoneId];
    setExplorationZone(zoneId);
    setSelectedBiome(zoneId);
    setActiveStepIndex(0);
    setIsAutoTouring(false);
    if (zone.superfoodIds.length > 0) {
      setSelectedMarkerId(zone.superfoodIds[0]);
    }
    retroAudio.playStageEnterSound();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([30, 40, 30]);
    }
  };

  // Exit exploration mode and return to full overview map of Bolivia
  const handleExitExploration = () => {
    setExplorationZone(null);
    setSelectedBiome('todos');
    setIsAutoTouring(false);
    retroAudio.playStepSound();
  };

  // Advance avatar to next superfood in the zone
  const handleNextSuperfood = () => {
    if (!currentZoneFoods.length) return;
    const nextIdx = (activeStepIndex + 1) % currentZoneFoods.length;
    setActiveStepIndex(nextIdx);
    setSelectedMarkerId(currentZoneFoods[nextIdx].ingredientId);
    retroAudio.playStepSound();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
  };

  // Move avatar to previous superfood in the zone
  const handlePrevSuperfood = () => {
    if (!currentZoneFoods.length) return;
    const prevIdx = activeStepIndex === 0 ? currentZoneFoods.length - 1 : activeStepIndex - 1;
    setActiveStepIndex(prevIdx);
    setSelectedMarkerId(currentZoneFoods[prevIdx].ingredientId);
    retroAudio.playStepSound();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
  };

  // Select superfood directly by step index
  const handleSelectZoneStep = (index: number) => {
    if (!currentZoneFoods[index]) return;
    setActiveStepIndex(index);
    setSelectedMarkerId(currentZoneFoods[index].ingredientId);
    retroAudio.playStepSound();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
  };

  // Auto-tour timer effect
  useEffect(() => {
    if (!isAutoTouring || !explorationZone || currentZoneFoods.length <= 1) return;

    const timer = setInterval(() => {
      setActiveStepIndex((prev) => {
        const nextIdx = (prev + 1) % currentZoneFoods.length;
        setSelectedMarkerId(currentZoneFoods[nextIdx].ingredientId);
        retroAudio.playStepSound();
        return nextIdx;
      });
    }, 3600);

    return () => clearInterval(timer);
  }, [isAutoTouring, explorationZone, currentZoneFoods]);

  // Open Unified Scientific Sheet Modal with "Mayor Información" by default
  const handleOpenDetailModal = (marker: typeof activeMarker) => {
    const canonicalId = normalizeMapIngredientId(marker.ingredientId);
    setScientificSheetFoodId(canonicalId);
    setIsScientificSheetOpen(true);
    if (marker.ingredient) {
      setModalIngredient(marker.ingredient);
    }
    retroAudio.playSuccessSound();
    haptics.trigger('medium');
  };

  // Counts by biome
  const counts = useMemo(() => {
    return {
      todos: enrichedMarkers.length,
      altiplano: enrichedMarkers.filter((m) => m.biome === 'altiplano').length,
      valles: enrichedMarkers.filter((m) => m.biome === 'valles').length,
      yungas: enrichedMarkers.filter((m) => m.biome === 'yungas').length,
      amazonia: enrichedMarkers.filter((m) => m.biome === 'amazonia').length,
    };
  }, [enrichedMarkers]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner / Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-925 to-stone-950 border border-stone-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mb-20" />

        {!hideHeroHeader && (
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
                <Compass className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Cartografía Biocultural de Bolivia</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-serif">
                Mapa de Superalimentos
              </h1>
              <p className="text-stone-300 text-sm md:text-base leading-relaxed">
                Explora los orígenes geográficos y pisos ecológicos de los superalimentos ancestrales de Bolivia: desde las cumbres heladas del <span className="text-amber-400 font-semibold">Altiplano</span> (3.800m), pasando por los templados <span className="text-emerald-400 font-semibold">Valles</span> (2.400m), hasta la biodiversidad de los <span className="text-sky-400 font-semibold">Yungas</span> (1.200m).
              </p>
            </div>

            {/* Quick Actions & Navigation */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {/* Avatar Live Status Pill */}
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-300 shadow-md">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-amber-400 bg-stone-900 shrink-0">
                  <img
                    src={currentAvatar.imageUrl}
                    alt={currentAvatar.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left text-xs leading-tight">
                  <span className="text-[10px] text-amber-400/80 font-semibold block">Posición del Avatar:</span>
                  <span className="font-bold text-white">{avatarCoords.name}</span>
                </div>
              </div>

              {onSwitchToSMB3Game && (
                <button
                  type="button"
                  onClick={() => {
                    const worldNum =
                      explorationZone === 'altiplano'
                        ? 1
                        : explorationZone === 'valles'
                        ? 2
                        : explorationZone === 'yungas'
                        ? 3
                        : explorationZone === 'amazonia'
                        ? 4
                        : undefined;
                    onSwitchToSMB3Game(worldNum);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold transition shadow-lg hover:shadow-amber-500/20 active:scale-95 cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>
                    {explorationZone
                      ? `Jugar Mundo ${
                          explorationZone === 'altiplano'
                            ? '1 (Altiplano)'
                            : explorationZone === 'valles'
                            ? '2 (Valles)'
                            : explorationZone === 'yungas'
                            ? '3 (Yungas)'
                            : '4 (Amazonía)'
                        }`
                      : 'Jugar en Mapa de Aventura'}
                  </span>
                </button>
              )}

              {onNavigateToPantry && (
                <button
                  type="button"
                  onClick={() => onNavigateToPantry()}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-850 text-stone-300 hover:text-white border border-stone-800 text-xs font-semibold transition shadow-sm cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ir a la Alacena</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* View Mode Switcher + Live Avatar Quick Info Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-800/80">
          <div className="inline-flex rounded-xl bg-stone-900/90 border border-stone-800 p-1 shadow-inner">
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Mapa Geográfico de Bolivia</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('elevation')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'elevation'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Mountain className="w-3.5 h-3.5" />
              <span>Perfil de Altitud</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-400">
            <Footprints className="w-3.5 h-3.5 text-amber-400" />
            <span>Tu avatar está en:</span>
            <span className="font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/30">
              {avatarCoords.name} ({avatarCoords.department})
            </span>
          </div>
        </div>

        {/* Filter Bar & Search */}
        <div className="relative z-10 mt-6 pt-6 border-t border-stone-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Biome Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mr-1">
              Pisos Ecológicos:
            </span>

            {/* Todos */}
            <button
              type="button"
              onClick={() => {
                setSelectedBiome('todos');
                if (explorationZone) handleExitExploration();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedBiome === 'todos' && !explorationZone
                  ? 'bg-stone-800 text-white border-amber-400 ring-1 ring-amber-400/40 shadow-sm'
                  : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-stone-200 hover:border-stone-700'
              }`}
            >
              <span>🌐 Todos</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 text-stone-300 font-mono">
                {counts.todos}
              </span>
            </button>

            {/* Altiplano */}
            <button
              type="button"
              onClick={() => handleEnterZone('altiplano')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedBiome === 'altiplano'
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500 ring-2 ring-amber-500/30 shadow-md'
                  : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-amber-300 hover:border-amber-500/40'
              }`}
            >
              <WorldAltiplanoIcon size={18} glow={selectedBiome === 'altiplano'} />
              <span>Altiplano</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                {counts.altiplano}
              </span>
              <span className="text-[10px] text-amber-400/70 hidden sm:inline">• 3.800m+</span>
            </button>

            {/* Valles */}
            <button
              type="button"
              onClick={() => handleEnterZone('valles')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedBiome === 'valles'
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500 ring-2 ring-emerald-500/30 shadow-md'
                  : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-emerald-300 hover:border-emerald-500/40'
              }`}
            >
              <WorldVallesIcon size={18} glow={selectedBiome === 'valles'} />
              <span>Valles</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                {counts.valles}
              </span>
              <span className="text-[10px] text-emerald-400/70 hidden sm:inline">• 2.400m</span>
            </button>

            {/* Yungas */}
            <button
              type="button"
              onClick={() => handleEnterZone('yungas')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedBiome === 'yungas'
                  ? 'bg-sky-950/80 text-sky-300 border-sky-500 ring-2 ring-sky-500/30 shadow-md'
                  : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-sky-300 hover:border-sky-500/40'
              }`}
            >
              <WorldAmazoniaIcon size={18} glow={selectedBiome === 'yungas'} />
              <span>Yungas</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-sky-500/20 text-sky-300 font-mono">
                {counts.yungas}
              </span>
              <span className="text-[10px] text-sky-400/70 hidden sm:inline">• 1.200m</span>
            </button>

            {/* Amazonía & Tierras Bajas */}
            <button
              type="button"
              onClick={() => handleEnterZone('amazonia')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedBiome === 'amazonia'
                  ? 'bg-rose-950/80 text-rose-300 border-rose-500 ring-2 ring-rose-500/30 shadow-md'
                  : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-rose-300 hover:border-rose-500/40'
              }`}
            >
              <WorldAmazoniaIcon size={18} glow={selectedBiome === 'amazonia'} />
              <span>Amazonía & Tierras Bajas</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 font-mono">
                {counts.amazonia}
              </span>
              <span className="text-[10px] text-rose-400/70 hidden sm:inline">• 200m</span>
            </button>
          </div>

          {/* Search input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por alimento o departamento..."
              className="w-full rounded-xl bg-stone-900/90 border border-stone-800 pl-9 pr-8 py-1.5 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Interactive Stage: Map / Elevation + Spotlight Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Center Stage: Stylized Map or Elevation Profile (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {viewMode === 'map' ? (
            /* =======================================================
               STYLED BOLIVIA SVG MAP WITH CUSTOM MARKERS
               ======================================================= */
            <div className="relative rounded-3xl bg-[#0e0c0b] border border-stone-800/90 overflow-hidden p-3 sm:p-5 shadow-2xl">
              {/* Map background ambient effects */}
              <div className="absolute inset-0 bg-[radial-gradient(#292524_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

              {/* Map Header Floating Controls */}
              <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
                {!explorationZone ? (
                  <>
                    <div className="px-3 py-1.5 rounded-full bg-stone-900/95 backdrop-blur-md border border-stone-700/80 text-xs font-bold text-stone-200 flex items-center gap-1.5 shadow-lg">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{filteredMarkers.length} Alimentos • 4 Áreas de Interés</span>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 backdrop-blur-md border border-amber-500/40 text-xs font-semibold text-amber-300 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Haz clic en un área para explorar con zoom</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs font-bold flex items-center gap-2 shadow-xl">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Modo Exploración: {currentZoneData?.name}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleExitExploration}
                      className="px-3 py-1.5 rounded-full bg-stone-900/95 hover:bg-stone-850 text-xs font-bold text-amber-300 border border-amber-500/50 hover:border-amber-400 transition flex items-center gap-1.5 cursor-pointer shadow-lg"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Zoom General (Ver Todo)</span>
                    </button>
                  </>
                )}

                {selectedBiome !== 'todos' && !explorationZone && (
                  <button
                    type="button"
                    onClick={() => setSelectedBiome('todos')}
                    className="px-2.5 py-1 rounded-full bg-stone-800/90 text-[11px] text-stone-300 border border-stone-700 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <span>Restablecer</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Map Legend (Bottom Right) */}
              <div className="absolute bottom-4 right-4 z-20 hidden sm:flex flex-col gap-1.5 p-3 rounded-2xl bg-stone-900/95 backdrop-blur-md border border-stone-800 text-[11px] shadow-xl">
                <span className="font-bold text-stone-300 uppercase tracking-wider text-[9.5px]">
                  Pisos Ecológicos (Clic para explorar)
                </span>
                <div
                  className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                  onClick={() => handleEnterZone('altiplano')}
                >
                  <WorldAltiplanoIcon size={16} glow={selectedBiome === 'altiplano'} />
                  <span className={selectedBiome === 'altiplano' ? 'font-bold text-amber-300' : 'text-stone-300'}>
                    Altiplano (3.600 - 4.500m)
                  </span>
                </div>
                <div
                  className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                  onClick={() => handleEnterZone('valles')}
                >
                  <WorldVallesIcon size={16} glow={selectedBiome === 'valles'} />
                  <span className={selectedBiome === 'valles' ? 'font-bold text-emerald-300' : 'text-stone-300'}>
                    Valles Interandinos (1.800 - 3.200m)
                  </span>
                </div>
                <div
                  className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                  onClick={() => handleEnterZone('yungas')}
                >
                  <WorldAmazoniaIcon size={16} glow={selectedBiome === 'yungas'} />
                  <span className={selectedBiome === 'yungas' ? 'font-bold text-sky-300' : 'text-stone-300'}>
                    Yungas & Selva (800 - 2.500m)
                  </span>
                </div>
                <div
                  className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                  onClick={() => handleEnterZone('amazonia')}
                >
                  <WorldAmazoniaIcon size={16} glow={selectedBiome === 'amazonia'} />
                  <span className={selectedBiome === 'amazonia' ? 'font-bold text-rose-300' : 'text-stone-300'}>
                    Amazonía & Tierras Bajas (200m)
                  </span>
                </div>
              </div>

              {/* SVG Canvas for Bolivia Map */}
              <div className="relative w-full aspect-[860/760] max-h-[720px] select-none">
                <svg
                  viewBox={currentViewBox}
                  className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-all duration-700 ease-in-out"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    {/* Altiplano Base Gradient */}
                    <linearGradient id="altiplanoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#451a03" stopOpacity="0.88" />
                      <stop offset="50%" stopColor="#78350f" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#292524" stopOpacity="0.92" />
                    </linearGradient>

                    {/* Valles Base Gradient */}
                    <linearGradient id="vallesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#064e3b" stopOpacity="0.88" />
                      <stop offset="60%" stopColor="#047857" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#14532d" stopOpacity="0.92" />
                    </linearGradient>

                    {/* Yungas Base Gradient */}
                    <linearGradient id="yungasGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.88" />
                      <stop offset="60%" stopColor="#0284c7" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#0369a1" stopOpacity="0.85" />
                    </linearGradient>

                    {/* Amazonía Base Gradient */}
                    <linearGradient id="amazoniaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#881337" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#be123c" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#14532d" stopOpacity="0.8" />
                    </linearGradient>

                    {/* Llanos / Amazonía Ambient Gradient */}
                    <linearGradient id="llanosGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1c1917" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#14532d" stopOpacity="0.45" />
                    </linearGradient>

                    {/* Tata Inti Solar Glow Gradient */}
                    <radialGradient id="intiSunGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
                      <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.9" />
                      <stop offset="80%" stopColor="#b45309" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
                    </radialGradient>

                    {/* Glow filter for active markers and solar deity */}
                    <filter id="markerGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f59e0b" floodOpacity="0.9" />
                    </filter>

                    <filter id="textileShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="1" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.7" />
                    </filter>

                    {/* 1. AGUAYO TEXTILE WOVEN SASH (Faja de Aguayo Tradicional) */}
                    <pattern id="aguayoRibbonPattern" width="96" height="16" patternUnits="userSpaceOnUse">
                      {/* Colored vertical stripes of natural Andean dyes */}
                      <rect x="0" y="0" width="16" height="16" fill="#991b1b" />
                      <rect x="16" y="0" width="16" height="16" fill="#d97706" />
                      <rect x="32" y="0" width="16" height="16" fill="#7c2d12" />
                      <rect x="48" y="0" width="16" height="16" fill="#047857" />
                      <rect x="64" y="0" width="16" height="16" fill="#1e3a8a" />
                      <rect x="80" y="0" width="16" height="16" fill="#701a75" />
                      {/* Diagonal warp and weft thread lines (urdimbre y trama) */}
                      <line x1="0" y1="0" x2="96" y2="16" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
                      <line x1="0" y1="8" x2="96" y2="24" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                      <line x1="0" y1="-8" x2="96" y2="8" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                      {/* Geometric diamond motif stitches (K'enko) */}
                      <polygon points="8,4 12,8 8,12 4,8" fill="rgba(254,240,138,0.7)" />
                      <polygon points="40,4 44,8 40,12 36,8" fill="rgba(254,240,138,0.7)" />
                      <polygon points="72,4 76,8 72,12 68,8" fill="rgba(254,240,138,0.7)" />
                    </pattern>

                    {/* 2. CHAKANA STEPPED TEXTILE PATTERN (Cruz Andina escalonada) */}
                    <pattern id="chakanaTextile" width="48" height="48" patternUnits="userSpaceOnUse">
                      {/* Stepped cross shape */}
                      <path
                        d="M 16 8 L 24 8 L 24 16 L 32 16 L 32 24 L 24 24 L 24 32 L 16 32 L 16 24 L 8 24 L 8 16 L 16 16 Z"
                        fill="none"
                        stroke="rgba(245,158,11,0.25)"
                        strokeWidth="1.2"
                      />
                      <rect x="18" y="18" width="4" height="4" fill="rgba(245,158,11,0.35)" />
                      {/* Fine diagonal weave hatch */}
                      <line x1="0" y1="0" x2="48" y2="48" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
                      <line x1="48" y1="0" x2="0" y2="48" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
                    </pattern>

                    {/* 3. ALTIPLANO TEXTILE: Wool/Alpaca Weave with Diamond Friezes */}
                    <pattern id="altiplanoTextileTexture" width="40" height="40" patternUnits="userSpaceOnUse">
                      {/* Diagonal wool twill grid */}
                      <line x1="0" y1="0" x2="40" y2="40" stroke="rgba(217,119,6,0.32)" strokeWidth="1" />
                      <line x1="0" y1="20" x2="40" y2="60" stroke="rgba(217,119,6,0.2)" strokeWidth="1" />
                      <line x1="0" y1="-20" x2="40" y2="20" stroke="rgba(217,119,6,0.2)" strokeWidth="1" />
                      <line x1="40" y1="0" x2="0" y2="40" stroke="rgba(245,158,11,0.25)" strokeWidth="0.8" />
                      {/* Puna stepped rhombus motif */}
                      <polygon
                        points="20,6 34,20 20,34 6,20"
                        fill="none"
                        stroke="rgba(251,191,36,0.35)"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                      />
                      <circle cx="20" cy="20" r="2.5" fill="rgba(251,191,36,0.5)" />
                    </pattern>

                    {/* 4. VALLES TEXTILE: Agricultural Andenes (Terraced Fields) & Earth Rows */}
                    <pattern id="vallesTextileTexture" width="36" height="36" patternUnits="userSpaceOnUse">
                      {/* Horizontal terrace steps (andenes / tacanas) */}
                      <line x1="0" y1="9" x2="36" y2="9" stroke="rgba(52,211,153,0.35)" strokeWidth="1.2" />
                      <line x1="0" y1="18" x2="36" y2="18" stroke="rgba(16,185,129,0.3)" strokeWidth="1.2" />
                      <line x1="0" y1="27" x2="36" y2="27" stroke="rgba(5,150,105,0.35)" strokeWidth="1.2" />
                      <line x1="0" y1="36" x2="36" y2="36" stroke="rgba(52,211,153,0.35)" strokeWidth="1.2" />
                      {/* Terraced vertical step offsets */}
                      <line x1="12" y1="0" x2="12" y2="9" stroke="rgba(52,211,153,0.35)" strokeWidth="1" />
                      <line x1="28" y1="9" x2="28" y2="18" stroke="rgba(52,211,153,0.35)" strokeWidth="1" />
                      <line x1="8" y1="18" x2="8" y2="27" stroke="rgba(52,211,153,0.35)" strokeWidth="1" />
                      <line x1="24" y1="27" x2="24" y2="36" stroke="rgba(52,211,153,0.35)" strokeWidth="1" />
                      {/* Seed motif dots in furrows */}
                      <circle cx="6" cy="4.5" r="1.5" fill="rgba(251,191,36,0.4)" />
                      <circle cx="22" cy="13.5" r="1.5" fill="rgba(251,191,36,0.4)" />
                      <circle cx="16" cy="22.5" r="1.5" fill="rgba(251,191,36,0.4)" />
                      <circle cx="32" cy="31.5" r="1.5" fill="rgba(251,191,36,0.4)" />
                    </pattern>

                    {/* 5. YUNGAS TEXTILE: Tropical Cloud-Forest Foliage & Tendril Embroidery */}
                    <pattern id="yungasTextileTexture" width="36" height="36" patternUnits="userSpaceOnUse">
                      {/* Chevron vine and canopy weave */}
                      <path
                        d="M 0 18 Q 9 6, 18 18 Q 27 30, 36 18"
                        fill="none"
                        stroke="rgba(56,189,248,0.35)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M 18 0 Q 27 12, 18 24 Q 9 36, 18 48"
                        fill="none"
                        stroke="rgba(14,165,233,0.25)"
                        strokeWidth="1"
                      />
                      {/* Embroidered leaf buds */}
                      <ellipse cx="9" cy="12" rx="3" ry="5" transform="rotate(35 9 12)" fill="rgba(56,189,248,0.3)" />
                      <ellipse cx="27" cy="24" rx="3" ry="5" transform="rotate(-35 27 24)" fill="rgba(56,189,248,0.3)" />
                      {/* Diagonal mist stitches */}
                      <line x1="0" y1="0" x2="36" y2="36" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" strokeDasharray="2 3" />
                    </pattern>

                    {/* 6. SALAR DE UYUNI: Hexagonal Salt Crust Polygonal Tessellation */}
                    <pattern id="salarHexagons" width="24" height="20.78" patternUnits="userSpaceOnUse">
                      <polygon
                        points="12,0 24,6.93 24,13.86 12,20.78 0,13.86 0,6.93"
                        fill="none"
                        stroke="rgba(203,213,225,0.6)"
                        strokeWidth="1"
                      />
                      <line x1="12" y1="0" x2="12" y2="4" stroke="rgba(203,213,225,0.4)" strokeWidth="0.8" />
                      <line x1="24" y1="6.93" x2="20" y2="8" stroke="rgba(203,213,225,0.4)" strokeWidth="0.8" />
                    </pattern>
                  </defs>

                  {/* -------------------------------------------------------------
                      TOP & BOTTOM ARTISTIC AGUAYO WOVEN RIBBONS (Fajas Andinas)
                      ------------------------------------------------------------- */}
                  <rect x="0" y="0" width="860" height="8" fill="url(#aguayoRibbonPattern)" />
                  <rect x="0" y="752" width="860" height="8" fill="url(#aguayoRibbonPattern)" />

                  {/* -------------------------------------------------------------
                      ARTISTIC CARTOGRAPHIC HALLMARKS: TATA INTI & CHAKANA COMPASS
                      ------------------------------------------------------------- */}

                  {/* Tata Inti: Sol Sagrado de Tiwanaku (Upper Right Celestial Realm) */}
                  <g transform="translate(730, 115)" filter="url(#textileShadow)" className="pointer-events-none select-none">
                    {/* Radial Sun Halo */}
                    <circle cx="0" cy="0" r="60" fill="url(#intiSunGlow)" opacity="0.45" />

                    {/* 16 Stepped Solar Beams (Rayos escalonados estilo Puerta del Sol) */}
                    {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
                      (angle, idx) => (
                        <g key={idx} transform={`rotate(${angle})`}>
                          <polygon
                            points="-4,-32 0,-48 4,-32"
                            fill={idx % 2 === 0 ? '#f59e0b' : '#fbbf24'}
                            stroke="#78350f"
                            strokeWidth="0.8"
                          />
                          <rect
                            x="-2"
                            y="-40"
                            width="4"
                            height="3"
                            fill={idx % 2 === 0 ? '#d97706' : '#fef08a'}
                          />
                        </g>
                      )
                    )}

                    {/* Central Solar Disc */}
                    <circle cx="0" cy="0" r="28" fill="#d97706" stroke="#fef08a" strokeWidth="2.5" />
                    <circle cx="0" cy="0" r="24" fill="#b45309" stroke="#fbbf24" strokeWidth="1" />

                    {/* Tiwanaku Mask Carving: Eyes, Nose and Solar Tears */}
                    <rect x="-11" y="-8" width="7" height="6" rx="1.5" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />
                    <rect x="4" y="-8" width="7" height="6" rx="1.5" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />
                    <circle cx="-7.5" cy="-5" r="1.5" fill="#451a03" />
                    <circle cx="7.5" cy="-5" r="1.5" fill="#451a03" />
                    {/* Nose & Mouth */}
                    <polygon points="0,-3 -3,3 3,3" fill="#fef08a" />
                    <rect x="-6" y="6" width="12" height="3" rx="1" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />
                    {/* Solar Tear drops (Lágrimas solares) */}
                    <circle cx="-7.5" cy="0" r="1.2" fill="#38bdf8" />
                    <circle cx="7.5" cy="0" r="1.2" fill="#38bdf8" />

                    {/* Label */}
                    <text
                      x="0"
                      y="42"
                      fill="#fbbf24"
                      fontSize="9"
                      fontWeight="bold"
                      letterSpacing="1.5"
                      textAnchor="middle"
                    >
                      TATA INTI
                    </text>
                  </g>

                  {/* Rosa de los Vientos Chakana (Andean Compass Rose - Upper Left) */}
                  <g transform="translate(95, 115)" filter="url(#textileShadow)" className="pointer-events-none select-none">
                    {/* Outer concentric sacred circle */}
                    <circle cx="0" cy="0" r="42" fill="none" stroke="rgba(245,158,11,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
                    <circle cx="0" cy="0" r="36" fill="#1c1917" stroke="#78350f" strokeWidth="1.5" />

                    {/* 8-Stepped Chakana Cross */}
                    <path
                      d="M -10 -24 L 10 -24 L 10 -10 L 24 -10 L 24 10 L 10 10 L 10 24 L -10 24 L -10 10 L -24 10 L -24 -10 L -10 -10 Z"
                      fill="#78350f"
                      stroke="#fbbf24"
                      strokeWidth="1.5"
                    />
                    {/* Inner Chakana Facet */}
                    <path
                      d="M -6 -16 L 6 -16 L 6 -6 L 16 -6 L 16 6 L 6 6 L 6 16 L -6 16 L -6 6 L -16 6 L -16 -6 L -6 -6 Z"
                      fill="#b45309"
                    />
                    <circle cx="0" cy="0" r="3.5" fill="#fef08a" stroke="#78350f" strokeWidth="1" />

                    {/* Cardinal Points with Quechua/Aymara names */}
                    <text x="0" y="-28" fill="#fef08a" fontSize="8" fontWeight="bold" textAnchor="middle">
                      N • ALAXPACHA
                    </text>
                    <text x="0" y="34" fill="#d97706" fontSize="7.5" fontWeight="bold" textAnchor="middle">
                      S • MANQHAPACHA
                    </text>
                    <text x="28" y="3" fill="#34d399" fontSize="7" fontWeight="bold" textAnchor="start">
                      E • ANTISUYO
                    </text>
                    <text x="-28" y="3" fill="#fbbf24" fontSize="7" fontWeight="bold" textAnchor="end">
                      O • KUNTISUYO
                    </text>
                  </g>

                  {/* -------------------------------------------------------------
                      TOPOGRAPHIC CONTOUR EMBROIDERY THREADS (Hilos de Curvas de Nivel)
                      ------------------------------------------------------------- */}
                  <g className="pointer-events-none select-none" opacity={textileOpacity * 0.9}>
                    {/* High Cordillera Contour 4.500m */}
                    <path
                      d="M 180 230 C 220 280, 240 380, 270 460 C 290 520, 280 580, 240 620"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="1.5"
                      strokeDasharray="5 3"
                    />
                    {/* Altiplano Slope Contour 3.800m */}
                    <path
                      d="M 210 210 C 260 270, 280 370, 310 450 C 330 510, 310 590, 270 630"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    {/* Valles Escarpment Contour 2.800m */}
                    <path
                      d="M 250 190 C 310 240, 350 330, 390 420 C 420 490, 410 570, 360 660"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="1.2"
                      strokeDasharray="5 3"
                    />
                    {/* Yungas Cloud Edge Contour 1.800m */}
                    <path
                      d="M 280 180 C 350 220, 410 290, 460 380 C 470 450, 450 540, 420 630"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    {/* Piedmont to Amazonia Contour 800m */}
                    <path
                      d="M 320 160 C 400 200, 470 270, 520 360 C 530 430, 500 520, 460 610"
                      fill="none"
                      stroke="#6ee7b7"
                      strokeWidth="1"
                      strokeDasharray="6 3"
                    />
                  </g>

                  {/* -------------------------------------------------------------
                      BOLIVIA BASE GEOGRAPHY: MACRO-REGIONS (Polygons / Paths)
                      ------------------------------------------------------------- */}

                  {/* Background: Bolivia General Outline (Llanos / Amazonía oriental) */}
                  <path
                    d="M 230 70 
                       L 360 50 
                       L 440 90 
                       L 520 150 
                       L 570 230 
                       L 660 270 
                       L 750 330 
                       L 780 430 
                       L 750 540 
                       L 680 570 
                       L 590 560 
                       L 510 590 
                       L 440 680 
                       L 370 690 
                       L 340 660 
                       L 280 630 
                       L 190 580 
                       L 170 510 
                       L 160 410 
                       L 155 330 
                       L 175 230 
                       Z"
                    fill="url(#llanosGradient)"
                    stroke="#57534e"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                    className="transition-all duration-500"
                  />

                  {/* Chakana Damask Sacred Geometry Watermark on Llanos */}
                  <path
                    d="M 460 160 L 680 280 L 740 430 L 670 550 L 530 550 L 460 380 Z"
                    fill="url(#chakanaTextile)"
                    opacity={textileOpacity * 0.35}
                    className="pointer-events-none"
                  />

                  {/* 4. AMAZONÍA & TIERRAS BAJAS REGION (Beni, Pando, Santa Cruz) */}
                  <path
                    d="M 360 50 
                       L 440 90 
                       L 520 150 
                       L 570 230 
                       L 660 270 
                       L 750 330 
                       L 780 430 
                       L 750 540 
                       L 680 570 
                       L 590 560 
                       L 510 590 
                       L 460 550 
                       L 470 450 
                       L 450 370 
                       L 480 370 
                       L 430 400 
                       L 360 340 
                       L 310 300 
                       L 270 260 
                       L 240 180 
                       L 360 50 
                       Z"
                    fill="url(#amazoniaGradient)"
                    stroke={selectedBiome === 'amazonia' ? '#fb7185' : '#e11d48'}
                    strokeWidth={selectedBiome === 'amazonia' ? '3.5' : '1.8'}
                    opacity={selectedBiome === 'todos' || selectedBiome === 'amazonia' ? 0.92 : 0.22}
                    className="cursor-pointer transition-all duration-300 hover:brightness-125"
                    onClick={() => handleEnterZone('amazonia')}
                  />
                  {/* Amazonía Boundary Stitches */}
                  <path
                    d="M 440 90 L 520 150 L 570 230 L 660 270 L 750 330 L 780 430 L 750 540"
                    fill="none"
                    stroke="#fb7185"
                    strokeWidth="1.5"
                    strokeDasharray="4 2 1 2"
                    className="pointer-events-none"
                  />
                  <text
                    x="610"
                    y="360"
                    fill="#fda4af"
                    fontSize="13"
                    fontWeight="bold"
                    letterSpacing="2"
                    textAnchor="middle"
                    className="pointer-events-none select-none drop-shadow-md"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'amazonia' ? 0.95 : 0.3}
                  >
                    🌿 AMAZONÍA & TIERRAS BAJAS
                  </text>

                  {/* 1. YUNGAS & CEJA DE SELVA REGION */}
                  <path
                    d="M 240 180 
                       C 270 190, 310 210, 350 230 
                       C 380 250, 420 280, 450 330 
                       L 480 370 
                       L 430 400 
                       L 360 340 
                       L 310 300 
                       L 270 260 
                       L 250 210 
                       Z"
                    fill="url(#yungasGradient)"
                    stroke={selectedBiome === 'yungas' ? '#38bdf8' : '#0284c7'}
                    strokeWidth={selectedBiome === 'yungas' ? '3.5' : '1.8'}
                    opacity={selectedBiome === 'todos' || selectedBiome === 'yungas' ? 0.95 : 0.25}
                    className="cursor-pointer transition-all duration-300 hover:brightness-125"
                    onClick={() => handleEnterZone('yungas')}
                  />
                  {/* Yungas Textile Overlay (Leaf & Tendril Tapestry) */}
                  <path
                    d="M 240 180 
                       C 270 190, 310 210, 350 230 
                       C 380 250, 420 280, 450 330 
                       L 480 370 
                       L 430 400 
                       L 360 340 
                       L 310 300 
                       L 270 260 
                       L 250 210 
                       Z"
                    fill="url(#yungasTextileTexture)"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'yungas' ? textileOpacity : 0.08}
                    className="pointer-events-none transition-opacity duration-300"
                  />
                  {/* Embroidered Chevron Boundary Stitches along Yungas Edge */}
                  <path
                    d="M 240 180 C 270 190, 310 210, 350 230 C 380 250, 420 280, 450 330 L 480 370"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 2 1 2"
                    className="pointer-events-none"
                  />
                  <text
                    x="345"
                    y="275"
                    fill="#38bdf8"
                    fontSize="12"
                    fontWeight="bold"
                    letterSpacing="2"
                    textAnchor="middle"
                    className="pointer-events-none select-none drop-shadow-md"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'yungas' ? 0.95 : 0.3}
                  >
                    🍃 YUNGAS
                  </text>

                  {/* 2. VALLES INTERANDINOS REGION */}
                  <path
                    d="M 310 330 
                       L 380 340 
                       L 450 370 
                       L 470 450 
                       L 450 550 
                       L 410 650 
                       L 360 670 
                       L 330 610 
                       L 320 520 
                       L 300 440 
                       L 310 360 
                       Z"
                    fill="url(#vallesGradient)"
                    stroke={selectedBiome === 'valles' ? '#34d399' : '#059669'}
                    strokeWidth={selectedBiome === 'valles' ? '3.5' : '1.8'}
                    opacity={selectedBiome === 'todos' || selectedBiome === 'valles' ? 0.95 : 0.25}
                    className="cursor-pointer transition-all duration-300 hover:brightness-125"
                    onClick={() => handleEnterZone('valles')}
                  />
                  {/* Valles Textile Overlay (Andenerías & Furrows Weave) */}
                  <path
                    d="M 310 330 
                       L 380 340 
                       L 450 370 
                       L 470 450 
                       L 450 550 
                       L 410 650 
                       L 360 670 
                       L 330 610 
                       L 320 520 
                       L 300 440 
                       L 310 360 
                       Z"
                    fill="url(#vallesTextileTexture)"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'valles' ? textileOpacity : 0.08}
                    className="pointer-events-none transition-opacity duration-300"
                  />
                  {/* Embroidered Boundary Stitches along Valley Escarpment */}
                  <path
                    d="M 450 370 L 470 450 L 450 550 L 410 650"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.5"
                    strokeDasharray="4 2 1 2"
                    className="pointer-events-none"
                  />
                  <text
                    x="375"
                    y="420"
                    fill="#34d399"
                    fontSize="13"
                    fontWeight="bold"
                    letterSpacing="2"
                    textAnchor="middle"
                    className="pointer-events-none select-none drop-shadow-md"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'valles' ? 0.95 : 0.3}
                  >
                    🌱 VALLES
                  </text>

                  {/* 3. ALTIPLANO & CORDILLERA REGION */}
                  <path
                    d="M 180 230 
                       L 250 220 
                       L 270 280 
                       L 300 360 
                       L 290 450 
                       L 310 540 
                       L 310 610 
                       L 260 620 
                       L 185 570 
                       L 165 480 
                       L 160 380 
                       L 165 290 
                       Z"
                    fill="url(#altiplanoGradient)"
                    stroke={selectedBiome === 'altiplano' ? '#fbbf24' : '#d97706'}
                    strokeWidth={selectedBiome === 'altiplano' ? '3.5' : '2'}
                    opacity={selectedBiome === 'todos' || selectedBiome === 'altiplano' ? 0.95 : 0.25}
                    className="cursor-pointer transition-all duration-300 hover:brightness-125"
                    onClick={() => handleEnterZone('altiplano')}
                  />
                  {/* Altiplano Textile Overlay (Alpaca Twill & Diamond Friezes) */}
                  <path
                    d="M 180 230 
                       L 250 220 
                       L 270 280 
                       L 300 360 
                       L 290 450 
                       L 310 540 
                       L 310 610 
                       L 260 620 
                       L 185 570 
                       L 165 480 
                       L 160 380 
                       L 165 290 
                       Z"
                    fill="url(#altiplanoTextileTexture)"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'altiplano' ? textileOpacity : 0.08}
                    className="pointer-events-none transition-opacity duration-300"
                  />
                  {/* Embroidered Cordillera Stitches */}
                  <path
                    d="M 250 220 L 270 280 L 300 360 L 290 450 L 310 540 L 310 610"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    strokeDasharray="4 2 1 2"
                    className="pointer-events-none"
                  />
                  <text
                    x="225"
                    y="380"
                    fill="#fbbf24"
                    fontSize="13"
                    fontWeight="bold"
                    letterSpacing="2"
                    textAnchor="middle"
                    className="pointer-events-none select-none drop-shadow-md"
                    opacity={selectedBiome === 'todos' || selectedBiome === 'altiplano' ? 0.95 : 0.3}
                  >
                    🏔️ ALTIPLANO
                  </text>

                  {/* -------------------------------------------------------------
                      INTERACTIVE 4-AREA ZOOM EXPLORATION PINS (IN OVERVIEW MODE)
                      ------------------------------------------------------------- */}
                  {!explorationZone && (
                    <g className="z-30">
                      {/* 1. Altiplano Area Zoom Pin */}
                      <g
                        transform="translate(235, 430)"
                        className="cursor-pointer group"
                        onClick={() => handleEnterZone('altiplano')}
                      >
                        <circle r="18" fill="#d97706" opacity="0.4" className="animate-ping" />
                        <rect
                          x="-64"
                          y="-14"
                          width="128"
                          height="28"
                          rx="14"
                          fill="#1c1917"
                          stroke="#f59e0b"
                          strokeWidth="2"
                          className="drop-shadow-xl group-hover:scale-105 transition-transform"
                        />
                        <text y="4" fill="#fbbf24" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                          🏔️ Altiplano (Zoom 🔍)
                        </text>
                      </g>

                      {/* 2. Valles Area Zoom Pin */}
                      <g
                        transform="translate(385, 480)"
                        className="cursor-pointer group"
                        onClick={() => handleEnterZone('valles')}
                      >
                        <circle r="18" fill="#059669" opacity="0.4" className="animate-ping" />
                        <rect
                          x="-60"
                          y="-14"
                          width="120"
                          height="28"
                          rx="14"
                          fill="#1c1917"
                          stroke="#10b981"
                          strokeWidth="2"
                          className="drop-shadow-xl group-hover:scale-105 transition-transform"
                        />
                        <text y="4" fill="#34d399" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                          🌱 Valles (Zoom 🔍)
                        </text>
                      </g>

                      {/* 3. Yungas Area Zoom Pin */}
                      <g
                        transform="translate(345, 240)"
                        className="cursor-pointer group"
                        onClick={() => handleEnterZone('yungas')}
                      >
                        <circle r="18" fill="#0284c7" opacity="0.4" className="animate-ping" />
                        <rect
                          x="-62"
                          y="-14"
                          width="124"
                          height="28"
                          rx="14"
                          fill="#1c1917"
                          stroke="#38bdf8"
                          strokeWidth="2"
                          className="drop-shadow-xl group-hover:scale-105 transition-transform"
                        />
                        <text y="4" fill="#7dd3fc" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                          🍃 Yungas (Zoom 🔍)
                        </text>
                      </g>

                      {/* 4. Amazonía Area Zoom Pin */}
                      <g
                        transform="translate(570, 360)"
                        className="cursor-pointer group"
                        onClick={() => handleEnterZone('amazonia')}
                      >
                        <circle r="18" fill="#e11d48" opacity="0.4" className="animate-ping" />
                        <rect
                          x="-72"
                          y="-14"
                          width="144"
                          height="28"
                          rx="14"
                          fill="#1c1917"
                          stroke="#fb7185"
                          strokeWidth="2"
                          className="drop-shadow-xl group-hover:scale-105 transition-transform"
                        />
                        <text y="4" fill="#fda4af" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                          🌿 Amazonía (Zoom 🔍)
                        </text>
                      </g>
                    </g>
                  )}

                  {/* -------------------------------------------------------------
                      EXPEDITION TRAIL CONNECTING ZONE SUPERFOODS (IN EXPLORATION MODE)
                      ------------------------------------------------------------- */}
                  {explorationZone && currentZoneFoods.length > 1 && (
                    <g className="pointer-events-none">
                      {/* Full dashed path for the zone */}
                      <polyline
                        points={currentZoneFoods.map((f) => `${f.coords.x},${f.coords.y}`).join(' ')}
                        fill="none"
                        stroke="#78716c"
                        strokeWidth="3.5"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                        opacity="0.5"
                      />
                      {/* Active completed path up to current step */}
                      <polyline
                        points={currentZoneFoods.slice(0, activeStepIndex + 1).map((f) => `${f.coords.x},${f.coords.y}`).join(' ')}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeLinecap="round"
                        opacity="0.9"
                      />
                    </g>
                  )}

                  {/* Lake Titicaca (Lago Titicaca) with Totora Reed Boat Art */}
                  <g className="cursor-pointer group" opacity="0.95">
                    <ellipse
                      cx="195"
                      cy="265"
                      rx="26"
                      ry="38"
                      transform="rotate(-25 195 265)"
                      fill="#0284c7"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    {/* Water ripple stitches */}
                    <path
                      d="M 180 260 Q 195 255, 210 260 M 182 272 Q 195 267, 208 272"
                      fill="none"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1"
                    />
                    {/* Mini Balsa de Totora (Traditional Reed Boat) */}
                    <path
                      d="M 188 250 Q 195 254, 202 250 Q 195 257, 188 250 Z"
                      fill="#fef08a"
                      stroke="#b45309"
                      strokeWidth="0.8"
                    />
                    <line x1="195" y1="245" x2="195" y2="252" stroke="#78350f" strokeWidth="0.8" />
                    <text
                      x="195"
                      y="268"
                      fill="#e0f2fe"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="select-none pointer-events-none"
                    >
                      L. Titicaca
                    </text>
                  </g>

                  {/* Salar de Uyuni with Hexagonal Salt Crust Tessellation */}
                  <g className="cursor-pointer group" opacity="0.95">
                    <ellipse
                      cx="220"
                      cy="510"
                      rx="42"
                      ry="26"
                      transform="rotate(10 220 510)"
                      fill="#f8fafc"
                      stroke="#cbd5e1"
                      strokeWidth="2"
                      fillOpacity="0.88"
                    />
                    {/* Overlay Hexagonal Salt Polygons Pattern */}
                    <ellipse
                      cx="220"
                      cy="510"
                      rx="40"
                      ry="24"
                      transform="rotate(10 220 510)"
                      fill="url(#salarHexagons)"
                      opacity="0.85"
                      className="pointer-events-none"
                    />
                    <text
                      x="220"
                      y="514"
                      fill="#1e293b"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="select-none pointer-events-none"
                    >
                      Salar de Uyuni
                    </text>
                  </g>

                  {/* Cordillera Real / Andean Peaks with Embroidered Snowcaps */}
                  <g opacity="0.85" className="pointer-events-none">
                    {/* Nevado Illimani */}
                    <g transform="translate(273, 298)">
                      <polygon points="-9,9 0,-10 9,9" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
                      <polygon points="-4,3 0,-10 4,3" fill="#ffffff" />
                      <line x1="0" y1="-10" x2="0" y2="9" stroke="#cbd5e1" strokeWidth="0.8" />
                    </g>
                    <text x="273" y="284" fill="#fef08a" fontSize="8" textAnchor="middle" fontWeight="bold">
                      Apu Illimani 6.438m
                    </text>

                    {/* Nevado Sajama */}
                    <g transform="translate(183, 438)">
                      <polygon points="-9,9 0,-10 9,9" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
                      <polygon points="-4,3 0,-10 4,3" fill="#ffffff" />
                      <line x1="0" y1="-10" x2="0" y2="9" stroke="#cbd5e1" strokeWidth="0.8" />
                    </g>
                    <text x="183" y="424" fill="#fef08a" fontSize="8" textAnchor="middle" fontWeight="bold">
                      Apu Sajama 6.542m
                    </text>
                  </g>

                  {/* -------------------------------------------------------------
                      PERSONALIZED SUPERFOOD MARKERS (PINPOINTS)
                      ------------------------------------------------------------- */}
                  {enrichedMarkers.map((marker) => {
                    const isVisible = filteredMarkers.some((m) => m.ingredientId === marker.ingredientId);
                    const isSelected = selectedMarkerId === marker.ingredientId;
                    const isHovered = hoveredMarkerId === marker.ingredientId;

                    // Pin colors based on biome
                    const biomeColor =
                      marker.biome === 'altiplano'
                        ? '#f59e0b'
                        : marker.biome === 'valles'
                        ? '#10b981'
                        : marker.biome === 'yungas'
                        ? '#0284c7'
                        : '#fb7185';

                    const zoneStepNumber = explorationZone
                      ? currentZoneFoods.findIndex((f) => f.ingredientId === marker.ingredientId) + 1
                      : 0;

                    return (
                      <g
                        key={marker.ingredientId}
                        transform={`translate(${marker.coords.x}, ${marker.coords.y})`}
                        className={`cursor-pointer transition-all duration-300 ${
                          isVisible ? 'opacity-100' : 'opacity-15 pointer-events-none'
                        }`}
                        onClick={() => {
                          setSelectedMarkerId(marker.ingredientId);
                          if (explorationZone) {
                            const idx = currentZoneFoods.findIndex((f) => f.ingredientId === marker.ingredientId);
                            if (idx !== -1) {
                              setActiveStepIndex(idx);
                              retroAudio.playStepSound();
                            }
                          }
                        }}
                        onMouseEnter={() => setHoveredMarkerId(marker.ingredientId)}
                        onMouseLeave={() => setHoveredMarkerId(null)}
                      >
                        {/* Radiant selection pulse ring */}
                        {isSelected && (
                          <circle
                            r="28"
                            fill="none"
                            stroke={biomeColor}
                            strokeWidth="2.5"
                            className="animate-ping"
                            opacity="0.6"
                          />
                        )}

                        {/* Outer Glow Halo for selected or hovered */}
                        {(isSelected || isHovered) && (
                          <circle
                            r="24"
                            fill={biomeColor}
                            opacity={isSelected ? '0.35' : '0.2'}
                            filter="url(#markerGlow)"
                          />
                        )}

                        {/* Marker Base Ring */}
                        <circle
                          r={isSelected ? '18' : '15'}
                          fill="#ffffff"
                          stroke={biomeColor}
                          strokeWidth={isSelected ? '3.5' : '2.5'}
                          className="transition-all duration-200"
                        />

                        {/* Image Thumbnail inside clip circle */}
                        <clipPath id={`clip-${marker.ingredientId}`}>
                          <circle r={isSelected ? '16' : '13'} />
                        </clipPath>

                        {marker.ingredient?.imageUrl ? (
                          <image
                            href={marker.ingredient.imageUrl}
                            x={isSelected ? -16 : -13}
                            y={isSelected ? -16 : -13}
                            width={isSelected ? 32 : 26}
                            height={isSelected ? 32 : 26}
                            clipPath={`url(#clip-${marker.ingredientId})`}
                            preserveAspectRatio="xMidYMid slice"
                          />
                        ) : (
                          <text
                            textAnchor="middle"
                            dy="5"
                            fontSize="13"
                            className="select-none pointer-events-none"
                          >
                            {marker.ingredient?.imageEmoji || '🌱'}
                          </text>
                        )}

                        {/* Emoji badge attached to pin */}
                        <circle
                          cx="11"
                          cy="11"
                          r="7.5"
                          fill="#1c1917"
                          stroke={biomeColor}
                          strokeWidth="1.5"
                        />
                        <text
                          x="11"
                          y="14"
                          fontSize="9"
                          textAnchor="middle"
                          className="select-none pointer-events-none"
                        >
                          {marker.ingredient?.imageEmoji || '🌱'}
                        </text>

                        {/* Step number badge when exploring zone */}
                        {explorationZone && zoneStepNumber > 0 && (
                          <g transform="translate(-11, -11)">
                            <circle
                              r="8"
                              fill="#1c1917"
                              stroke={biomeColor}
                              strokeWidth="1.5"
                            />
                            <text
                              y="3"
                              fill="#ffffff"
                              fontSize="8"
                              fontWeight="bold"
                              textAnchor="middle"
                              className="select-none pointer-events-none"
                            >
                              {zoneStepNumber}
                            </text>
                          </g>
                        )}

                        {/* Marker Label Badge (Name under the pin) */}
                        <g transform="translate(0, 24)">
                          <rect
                            x={-marker.commonName.length * 3.8 - 6}
                            y="0"
                            width={marker.commonName.length * 7.6 + 12}
                            height="16"
                            rx="8"
                            fill={isSelected ? '#1c1917' : 'rgba(28, 25, 23, 0.88)'}
                            stroke={isSelected ? biomeColor : '#57534e'}
                            strokeWidth={isSelected ? '1.5' : '1'}
                            className="drop-shadow-md"
                          />
                          <text
                            y="11"
                            fill={isSelected ? '#ffffff' : '#e7e5e4'}
                            fontSize="9"
                            fontWeight={isSelected ? 'bold' : '600'}
                            textAnchor="middle"
                            className="select-none pointer-events-none"
                          >
                            {marker.commonName}
                          </text>
                        </g>

                        {/* Hover Quick Tooltip */}
                        {isHovered && !isSelected && (
                          <g transform="translate(0, -32)" className="pointer-events-none z-50">
                            <rect
                              x="-80"
                              y="-22"
                              width="160"
                              height="24"
                              rx="6"
                              fill="#1c1917"
                              stroke={biomeColor}
                              strokeWidth="1.5"
                              className="drop-shadow-xl"
                            />
                            <text
                              x="0"
                              y="-7"
                              fill="#ffffff"
                              fontSize="9.5"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {marker.name.split('/')[0]} • {marker.altitudeMsnm}m
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* -------------------------------------------------------------
                      ACTIVE PLAYER AVATAR TOKEN ON GEOGRAPHIC MAP
                      ------------------------------------------------------------- */}
                  {activeAvatarPosition && (
                    <g
                      transform={`translate(${activeAvatarPosition.x}, ${activeAvatarPosition.y})`}
                      className="cursor-pointer z-40 transition-transform duration-700 ease-out"
                      onClick={() => onSwitchToSMB3Game && onSwitchToSMB3Game()}
                    >
                      {/* Pulsing selection wave */}
                      <circle
                        r="30"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                        className="animate-ping"
                        opacity="0.75"
                      />
                      {/* Background shadow */}
                      <ellipse
                        cx="0"
                        cy="18"
                        rx="14"
                        ry="5"
                        fill="rgba(0,0,0,0.6)"
                      />
                      {/* Outer Ring */}
                      <circle
                        r="18"
                        fill="#0c0806"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                        className="drop-shadow-2xl"
                      />
                      <clipPath id="geo-avatar-clip-pin">
                        <circle r="16" />
                      </clipPath>
                      {/* Avatar Face image */}
                      <image
                        href={currentAvatar.imageUrl}
                        x="-16"
                        y="-16"
                        width="32"
                        height="32"
                        clipPath="url(#geo-avatar-clip-pin)"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      {/* Top Label Pin */}
                      <g transform="translate(0, -26)">
                        <rect
                          x={explorationZone ? "-68" : "-50"}
                          y="-9"
                          width={explorationZone ? "136" : "100"}
                          height="18"
                          rx="9"
                          fill="#f59e0b"
                          stroke="#ffffff"
                          strokeWidth="1.2"
                          className="drop-shadow-lg"
                        />
                        <text
                          x="0"
                          y="3"
                          fill="#000000"
                          fontSize="8.5"
                          fontWeight="900"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          {explorationZone
                            ? `📍 ${currentAvatar.name.split(' ')[0]} en ${activeAvatarPosition.name.slice(0, 13)}`
                            : `📍 ${currentAvatar.name.split(' ')[0]} AQUÍ`}
                        </text>
                      </g>
                    </g>
                  )}
                </svg>
              </div>

              {/* -------------------------------------------------------------
                  EXPLORATION CONTROLLER BAR (WHEN IN ZONE EXPLORATION MODE)
                  ------------------------------------------------------------- */}
              {explorationZone && currentZoneData && (
                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-stone-900 via-stone-900/95 to-stone-900 border border-amber-500/40 shadow-xl space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-800">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-2 rounded-xl bg-amber-500/20 border border-amber-500/40">
                        {currentZoneData.icon}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{currentZoneData.name}</h4>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            Paso {activeStepIndex + 1} de {currentZoneFoods.length}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400">
                          {currentZoneData.altitudeRange} • {currentZoneData.keyDepartments.slice(0, 3).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={handlePrevSuperfood}
                        className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1 transition border border-stone-700 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Anterior</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSuperfood}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold flex items-center gap-1 transition shadow-md cursor-pointer"
                      >
                        <span>Siguiente</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAutoTouring((prev) => !prev)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                          isAutoTouring
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse'
                            : 'bg-stone-800/80 border-stone-700 text-stone-300 hover:bg-stone-700'
                        }`}
                      >
                        {isAutoTouring ? (
                          <>
                            <Pause className="w-3 h-3 text-amber-400" />
                            <span>Pausar Tour</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 text-amber-400" />
                            <span>Auto Tour</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleExitExploration}
                        className="px-3 py-1.5 rounded-xl bg-stone-800/80 hover:bg-stone-700 text-stone-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition border border-stone-700 cursor-pointer"
                        title="Regresar al mapa general de Bolivia"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Salir de Zona</span>
                      </button>
                    </div>
                  </div>

                  {/* Horizontal superfood steps progression */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                    {currentZoneFoods.map((food, idx) => {
                      const isCurrent = idx === activeStepIndex;
                      return (
                        <button
                          key={food.ingredientId}
                          type="button"
                          onClick={() => handleSelectZoneStep(idx)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs whitespace-nowrap transition cursor-pointer shrink-0 ${
                            isCurrent
                              ? 'bg-amber-500/30 border-amber-400 text-white font-bold shadow-lg ring-1 ring-amber-400/50'
                              : 'bg-stone-800/60 border-stone-700/60 text-stone-400 hover:text-stone-200 hover:border-stone-600'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              isCurrent ? 'bg-amber-400 text-stone-950' : 'bg-stone-700 text-stone-300'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span>{food.ingredient?.imageEmoji || '🌱'}</span>
                          <span>{food.commonName}</span>
                          <span className="text-[10px] font-mono opacity-75">{food.altitudeMsnm}m</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  4 ÁREAS DE INTERÉS DE BOLIVIA (IN OVERVIEW MODE)
                  ------------------------------------------------------------- */}
              {!explorationZone && (
                <div className="mt-4 p-4 rounded-2xl bg-stone-900/80 border border-stone-800 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-amber-400" />
                      <h4 className="text-xs font-bold text-stone-200 uppercase tracking-wider">
                        4 Áreas de Interés de Bolivia • Exploración con Zoom
                      </h4>
                    </div>
                    <span className="text-[11px] text-stone-400 hidden sm:inline">
                      Haz clic en un área para hacer zoom y recorrerla con tu avatar
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {Object.values(BOLIVIA_EXPLORATION_ZONES).map((zone) => {
                      const zoneFoodCount = enrichedMarkers.filter((m) => m.biome === zone.id).length;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => handleEnterZone(zone.id)}
                          className="p-3 rounded-xl bg-stone-800/60 hover:bg-stone-800 border border-stone-700/70 hover:border-amber-500/60 text-left transition group cursor-pointer flex flex-col justify-between space-y-2 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl p-1.5 rounded-lg bg-stone-900 border border-stone-700">
                                {zone.icon}
                              </span>
                              <div>
                                <span className="text-xs font-bold text-white block group-hover:text-amber-300 transition">
                                  {zone.name}
                                </span>
                                <span className="text-[10px] text-amber-400/90 font-mono block">
                                  {zone.altitudeRange}
                                </span>
                              </div>
                            </div>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                              {zoneFoodCount} alimentos
                            </span>
                          </div>

                          <p className="text-[11px] text-stone-400 line-clamp-1">
                            {zone.keyDepartments.slice(0, 2).join(', ')}
                          </p>

                          <div className="flex items-center justify-between text-[11px] font-bold text-amber-400 pt-1 border-t border-stone-700/50">
                            <span>Explorar con Zoom</span>
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* =======================================================
               ELEVATION TRANSECT PROFILE VIEW (4.500m -> 200m)
               ======================================================= */
            <div className="relative rounded-3xl bg-stone-900/90 border border-stone-800 p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Mountain className="w-5 h-5 text-amber-400" />
                    <span>Gradiente Altitudinal de Superalimentos</span>
                  </h3>
                  <p className="text-xs text-stone-400">
                    A mayor altitud, menor presión de oxígeno y mayor radiación UV, lo que obliga a la planta a sintetizar defensas químicas extraordinarias.
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  4.500m ➔ 200m
                </span>
              </div>

              {/* Visual Elevation Graph */}
              <div className="space-y-4">
                {/* 1. Altiplano Bracket */}
                <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🏔️</span>
                      <div>
                        <h4 className="text-sm font-bold text-amber-300">
                          Piso Altiplánico & Puna Andina (3.600 - 4.500 msnm)
                        </h4>
                        <span className="text-[11px] text-amber-400/80">
                          Presión O2: 60% del nivel del mar • Heladas nocturnas de -15°C • Radiación UV extrema
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-400">
                      7 Alimentos
                    </span>
                  </div>

                  {/* Food Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                    {enrichedMarkers
                      .filter((m) => m.biome === 'altiplano')
                      .map((item) => (
                        <button
                          key={item.ingredientId}
                          type="button"
                          onClick={() => setSelectedMarkerId(item.ingredientId)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                            selectedMarkerId === item.ingredientId
                              ? 'bg-amber-500/30 border-amber-400 text-white shadow-md'
                              : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-amber-500/40'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white p-0.5 shrink-0 border border-stone-300">
                            {item.ingredient?.imageUrl ? (
                              <img
                                src={item.ingredient.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <span>{item.ingredient?.imageEmoji}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold block truncate">
                              {item.commonName}
                            </span>
                            <span className="text-[10px] text-amber-400 font-mono">
                              {item.altitudeMsnm}m
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* 2. Valles Bracket */}
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🌱</span>
                      <div>
                        <h4 className="text-sm font-bold text-emerald-300">
                          Valles Interandinos & Quebradas (1.800 - 3.200 msnm)
                        </h4>
                        <span className="text-[11px] text-emerald-400/80">
                          Presión O2: 78% del nivel del mar • Suelos aluviales fértiles • Alta densidad proteica
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      6 Alimentos
                    </span>
                  </div>

                  {/* Food Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                    {enrichedMarkers
                      .filter((m) => m.biome === 'valles')
                      .map((item) => (
                        <button
                          key={item.ingredientId}
                          type="button"
                          onClick={() => setSelectedMarkerId(item.ingredientId)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                            selectedMarkerId === item.ingredientId
                              ? 'bg-emerald-500/30 border-emerald-400 text-white shadow-md'
                              : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-emerald-500/40'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white p-0.5 shrink-0 border border-stone-300">
                            {item.ingredient?.imageUrl ? (
                              <img
                                src={item.ingredient.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <span>{item.ingredient?.imageEmoji}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold block truncate">
                              {item.commonName}
                            </span>
                            <span className="text-[10px] text-emerald-400 font-mono">
                              {item.altitudeMsnm}m
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* 3. Yungas Bracket */}
                <div className="p-4 rounded-2xl bg-sky-950/30 border border-sky-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🍃</span>
                      <div>
                        <h4 className="text-sm font-bold text-sky-300">
                          Yungas, Ceja de Selva & Subtrópico (200 - 2.500 msnm)
                        </h4>
                        <span className="text-[11px] text-sky-400/80">
                          Humedad constante de niebla • Récord mundial de Vitamina C y Selenio • Fructooligosacáridos (FOS)
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-sky-400">
                      7 Alimentos
                    </span>
                  </div>

                  {/* Food Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                    {enrichedMarkers
                      .filter((m) => m.biome === 'yungas')
                      .map((item) => (
                        <button
                          key={item.ingredientId}
                          type="button"
                          onClick={() => setSelectedMarkerId(item.ingredientId)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                            selectedMarkerId === item.ingredientId
                              ? 'bg-sky-500/30 border-sky-400 text-white shadow-md'
                              : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-sky-500/40'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white p-0.5 shrink-0 border border-stone-300">
                            {item.ingredient?.imageUrl ? (
                              <img
                                src={item.ingredient.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <span>{item.ingredient?.imageEmoji}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold block truncate">
                              {item.commonName}
                            </span>
                            <span className="text-[10px] text-sky-400 font-mono">
                              {item.altitudeMsnm}m
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* 4. Amazonía & Tierras Bajas Bracket */}
                <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🌿</span>
                      <div>
                        <h4 className="text-sm font-bold text-rose-300">
                          Amazonía & Tierras Bajas (130 - 500 msnm)
                        </h4>
                        <span className="text-[11px] text-rose-400/80">
                          Llanos de Moxos, Chiquitanía y Selva Húmeda Tropical • Castaña, Açai, Cacao silvestre y Vainilla
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-rose-400">
                      {enrichedMarkers.filter((m) => m.biome === 'amazonia').length} Alimentos
                    </span>
                  </div>

                  {/* Food Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                    {enrichedMarkers
                      .filter((m) => m.biome === 'amazonia')
                      .map((item) => (
                        <button
                          key={item.ingredientId}
                          type="button"
                          onClick={() => setSelectedMarkerId(item.ingredientId)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                            selectedMarkerId === item.ingredientId
                              ? 'bg-rose-500/30 border-rose-400 text-white shadow-md'
                              : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-rose-500/40'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white p-0.5 shrink-0 border border-stone-300">
                            {item.ingredient?.imageUrl ? (
                              <img
                                src={item.ingredient.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <span>{item.ingredient?.imageEmoji}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold block truncate">
                              {item.commonName}
                            </span>
                            <span className="text-[10px] text-rose-400 font-mono">
                              {item.altitudeMsnm}m
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Horizontal Superfood Selector Carousel */}
          <div className="p-4 rounded-3xl bg-stone-900/80 border border-stone-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-stone-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Superalimentos en {activeBiomeDef.title}</span>
              </span>
              <span className="text-stone-500 font-mono">
                {filteredMarkers.length} disponibles
              </span>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-1 scrollbar-none">
              {filteredMarkers.map((marker) => {
                const isSelected = selectedMarkerId === marker.ingredientId;
                return (
                  <button
                    key={marker.ingredientId}
                    type="button"
                    onClick={() => setSelectedMarkerId(marker.ingredientId)}
                    className={`shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-950/80 border-amber-400 shadow-md ring-1 ring-amber-400/50'
                        : 'bg-stone-950/80 border-stone-800 hover:border-stone-700 text-stone-300'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-stone-200/80 p-0.5 shrink-0 flex items-center justify-center shadow-xs">
                      {marker.ingredient?.imageUrl ? (
                        <img
                          src={marker.ingredient.imageUrl}
                          alt={marker.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span>{marker.ingredient?.imageEmoji}</span>
                      )}
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold text-stone-100 block truncate max-w-[120px]">
                        {marker.commonName}
                      </span>
                      <span className="text-[10px] text-amber-400 font-mono block">
                        {marker.altitudeMsnm} msnm
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Spotlight Inspector for Selected Superfood (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {activeMarker && (
            <div className="rounded-3xl bg-stone-900 border border-stone-800 p-5 sm:p-6 shadow-2xl space-y-5 relative overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                {/* Biome badge */}
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                    activeMarker.biome === 'altiplano'
                      ? 'bg-amber-950/70 border-amber-500/50 text-amber-300'
                      : activeMarker.biome === 'valles'
                      ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300'
                      : 'bg-sky-950/70 border-sky-500/50 text-sky-300'
                  }`}
                >
                  {activeMarker.biome === 'altiplano'
                    ? '🏔️ Altiplano'
                    : activeMarker.biome === 'valles'
                    ? '🌱 Valles'
                    : '🍃 Yungas'}
                  <span className="font-mono opacity-80">• {activeMarker.altitudeMsnm}m</span>
                </span>

                {/* Stock in pantry indicator */}
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                    activeMarker.stock > 0
                      ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400'
                  }`}
                >
                  Stock: {activeMarker.stock}g
                </span>
              </div>

              {/* Superfood Photo on Crisp White Background */}
              <div className="relative rounded-2xl bg-white border border-stone-200/90 p-4 flex items-center justify-center aspect-[4/3] shadow-inner group">
                {activeMarker.ingredient?.imageUrl ? (
                  <img
                    src={activeMarker.ingredient.imageUrl}
                    alt={activeMarker.name}
                    referrerPolicy="no-referrer"
                    className="max-h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-6xl">{activeMarker.ingredient?.imageEmoji}</span>
                )}
                <span className="absolute bottom-2 right-2 text-xs bg-stone-900/90 text-stone-100 px-2 py-0.5 rounded-lg border border-stone-700">
                  {activeMarker.ingredient?.imageEmoji}
                </span>
              </div>

              {/* Title & Origin Details */}
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white font-serif">
                  {activeMarker.name}
                </h3>
                {activeMarker.quechuaAymaraName && (
                  <p className="text-xs text-amber-400 italic">
                    {activeMarker.quechuaAymaraName}
                  </p>
                )}
                <div className="flex items-center gap-1.5 text-xs text-stone-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="font-semibold text-stone-300">
                    {activeMarker.department}
                  </span>
                  <span>—</span>
                  <span className="truncate">{activeMarker.specificLocation}</span>
                </div>
              </div>

              {/* Microclimate Adaptation Secret */}
              <div className="p-3.5 rounded-2xl bg-stone-950/90 border border-stone-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Wind className="w-3.5 h-3.5 text-amber-400" />
                  <span>Adaptación al Piso Ecológico</span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {activeMarker.microclimateSecret}
                </p>
              </div>

              {/* Key Benefit Highlights */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                  Propiedad Biológica Destacada:
                </span>
                <p className="text-xs text-stone-200 bg-stone-950/60 p-3 rounded-xl border border-stone-800/80 leading-relaxed">
                  💡 {activeMarker.keyBenefit}
                </p>
              </div>

              {/* Traditional Culinary Preparation */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                  Cocina Tradicional Boliviana:
                </span>
                <p className="text-xs text-stone-400 leading-relaxed">
                  🍲 {activeMarker.traditionalPreparation}
                </p>
              </div>

              {/* CTAs: 5-Layer Deep Dive, Avatar Exploration & Cooking */}
              <div className="pt-2 space-y-2">
                {/* Avatar Move & Exploration Actions */}
                <div className="p-3 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5">
                      <Footprints className="w-3.5 h-3.5 text-amber-400" />
                      <span>Exploración con Avatar</span>
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">
                      {currentAvatar.name.split(' ')[0]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const targetSector =
                        INGREDIENT_TO_SECTOR_MAP[activeMarker.ingredientId] ||
                        INGREDIENT_TO_SECTOR_MAP[normalizeMapIngredientId(activeMarker.ingredientId)] ||
                        'sector_uyuni_salina';
                      setCurrentSectorId(targetSector);
                      retroAudio.playStepSound();
                      haptics.trigger('light');
                    }}
                    className="w-full rounded-xl bg-amber-600/30 hover:bg-amber-600/45 text-amber-200 hover:text-white border border-amber-500/40 py-2.5 px-3 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Footprints className="w-3.5 h-3.5" />
                    <span>Mover mi Avatar a {activeMarker.department}</span>
                  </button>

                  {onSwitchToSMB3Game && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetSector =
                          INGREDIENT_TO_SECTOR_MAP[activeMarker.ingredientId] ||
                          INGREDIENT_TO_SECTOR_MAP[normalizeMapIngredientId(activeMarker.ingredientId)] ||
                          'sector_uyuni_salina';
                        setCurrentSectorId(targetSector);
                        retroAudio.playStageEnterSound();
                        haptics.trigger('medium');
                        onSwitchToSMB3Game(undefined, targetSector);
                      }}
                      className="w-full rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white py-2.5 px-3 text-xs font-bold transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>Explorar Aventura en este Sector</span>
                    </button>
                  )}
                </div>

                {/* Scientific Sheet CTA */}
                <button
                  type="button"
                  onClick={() => handleOpenDetailModal(activeMarker)}
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 hover:brightness-110 py-3 px-4 text-xs font-bold text-white shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>Ver Ficha Científica (Beneficios, Nutrición y Fuentes)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Quick Add 50g to Pantry Button */}
                <button
                  type="button"
                  onClick={() => modifyPantryStock(activeMarker.ingredientId, 50)}
                  className="w-full rounded-xl bg-stone-800 hover:bg-stone-750 py-2.5 px-4 text-xs font-semibold text-stone-200 hover:text-white border border-stone-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>+ Agregar 50g a mi Alacena</span>
                </button>

                {onSelectIngredientForCooking && activeMarker.isUnlocked && (
                  <button
                    type="button"
                    onClick={() => onSelectIngredientForCooking(activeMarker.ingredientId)}
                    className="w-full rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 py-2 px-4 text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Ver Recetas con {activeMarker.commonName}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Regional Ecological Insight Card */}
          <div className="rounded-3xl bg-stone-900/60 border border-stone-800/80 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{activeBiomeDef.icon}</span>
              <div>
                <h4 className="text-xs font-bold text-stone-200">
                  {activeBiomeDef.title}
                </h4>
                <span className="text-[10px] text-stone-400">
                  {activeBiomeDef.altitudeRange}
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {activeBiomeDef.overview}
            </p>
            <div className="pt-2 border-t border-stone-800 text-[11px] text-stone-400 flex flex-wrap gap-1.5">
              <span className="font-semibold text-stone-300">Departamentos clave:</span>
              <span>{activeBiomeDef.keyDepartments.join(' • ')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Scientific Sheet Modal with "Mayor Información" Disclosure Open by Default */}
      {isScientificSheetOpen && scientificSheetFoodId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-[#14100e] border border-amber-500/40 p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#2e2621]">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 font-mono">
                  Ficha Científica & Bioquímica Unificada
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsScientificSheetOpen(false)}
                className="p-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition cursor-pointer"
                aria-label="Cerrar Ficha Científica"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <UnifiedProductCardCascade
              foodId={scientificSheetFoodId}
              initialDeepModalOpen={true}
              mode="adventure"
              isUnlocked={state.unlockedIngredients.includes(scientificSheetFoodId)}
              onNavigateToKitchen={(ingId) => {
                setIsScientificSheetOpen(false);
                if (onSelectIngredientForCooking) onSelectIngredientForCooking(ingId);
              }}
              onNavigateToPantry={() => {
                setIsScientificSheetOpen(false);
                if (onNavigateToPantry) onNavigateToPantry();
              }}
            />
          </div>
        </div>
      )}

      {/* Full 5-Layer Detail Modal Integration */}
      <SuperfoodDetailModal
        ingredient={modalIngredient}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onSelectForCooking={onSelectIngredientForCooking}
        onNavigateToPantry={(ingId) => {
          setIsDetailModalOpen(false);
          if (onNavigateToPantry) onNavigateToPantry(ingId);
        }}
      />
    </div>
  );
};
