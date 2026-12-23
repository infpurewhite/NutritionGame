import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Sparkles,
  Mountain,
  Zap,
  Lock,
  Unlock,
  Info,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  RotateCcw,
  Scale,
  Filter,
  X,
  RefreshCw,
  Maximize2,
  Target,
  BookmarkCheck,
  Layers,
  Compass,
  ChefHat,
  Eye,
  Activity,
  Heart,
  Leaf,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { AndeanIngredient, AndeanBenefitCategory } from '../types/nutrition';
import { ANDEAN_BENEFIT_FILTERS, BENEFIT_TO_GOAL_MAP } from '../data/andeanIngredients';
import { SuperfoodDetailModal } from './SuperfoodDetailModal';
import {
  EcologicalWorldIcon,
  EcologicalWorldBadge,
  getEcologicalWorld,
  EcologicalWorldId,
  ECOLOGICAL_WORLDS_DATA,
  WorldAmazoniaIcon,
  WorldVallesIcon,
  WorldAltiplanoIcon,
} from './icons/EcologicalWorldIcons';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import { EmptyState } from './UIFeedback';
import { getSuperfoodNutritionalProfile } from '../data/superfoodNutritionalProfiles';
import { getUnifiedSuperfoodData, UNIFIED_SUPERFOODS_CATALOG } from '../data/unifiedSuperfoodCatalog';
import { UnifiedProductCardCascade } from './UnifiedProductCardCascade';
import { AndeanMacronutrientRadar } from './AndeanMacronutrientRadar';

interface PantryViewProps {
  onSelectIngredientForCooking?: ((ingredientId: string) => void) | undefined;
  onNavigateToMap?: (() => void) | undefined;
  initialIngredientId?: string | undefined;
}

export const PantryView: React.FC<PantryViewProps> = ({
  onSelectIngredientForCooking,
  onNavigateToMap,
  initialIngredientId,
}) => {
  const {
    state,
    activeGoalDef,
    allIngredients,
    unlockIngredient,
    modifyPantryStock,
    setPantryStock,
    clearPantryStock,
    addXP,
    completeChallenge,
    checkAndUnlockBadge,
    isSuperfoodOffline,
  } = useNutritionGame();

  const [selectedBenefit, setSelectedBenefit] = useState<string>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedWorld, setSelectedWorld] = useState<EcologicalWorldId | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<AndeanIngredient | null>(
    allIngredients[0] || null
  );

  // Progressive Disclosure: Track which card is expanded inline, and which food opens in full modal cascade
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [activeCascadeModalId, setActiveCascadeModalId] = useState<string | null>(null);

  // Superfood Property Popup & 3-Questions Quiz Unlock State
  const [modalIngredient, setModalIngredient] = useState<AndeanIngredient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [startModalInQuiz, setStartModalInQuiz] = useState<boolean>(false);

  // Selected ingredients for the D3 Macronutrient Radar Chart
  const [radarSelectedIngredients, setRadarSelectedIngredients] = useState<AndeanIngredient[]>(() => {
    if (initialIngredientId) {
      const match = allIngredients.find((i) => i.id === initialIngredientId);
      if (match) return [match];
    }
    const defaultIds = ['quinua_real', 'tarwi_chocho', 'canahua'];
    const matched = allIngredients.filter((i) => defaultIds.includes(i.id));
    return matched.length > 0 ? matched : allIngredients.slice(0, 3);
  });

  const handleToggleRadarIngredient = (ing: AndeanIngredient) => {
    haptics.trigger('selection');
    setRadarSelectedIngredients((prev) => {
      const exists = prev.some((i) => i.id === ing.id);
      if (exists) {
        return prev.filter((i) => i.id !== ing.id);
      } else {
        return [...prev, ing];
      }
    });
  };

  const handleClearRadar = () => {
    haptics.trigger('light');
    setRadarSelectedIngredients([]);
  };

  const handleSelectRadarPreset = (ingredientIds: string[]) => {
    haptics.trigger('selection');
    const matched = allIngredients.filter((i) => ingredientIds.includes(i.id));
    setRadarSelectedIngredients(matched);
  };

  // Real-time count of superfoods for each benefit
  const benefitCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: allIngredients.length };
    for (const b of ANDEAN_BENEFIT_FILTERS) {
      counts[b.id] = allIngredients.filter(
        (ing) => ing.specificBenefits && ing.specificBenefits.includes(b.id)
      ).length;
    }
    return counts;
  }, [allIngredients]);

  // Active benefit definition
  const activeBenefitDef = useMemo(() => {
    return ANDEAN_BENEFIT_FILTERS.find((b) => b.id === selectedBenefit) || null;
  }, [selectedBenefit]);

  // Check if a specific benefit filter is active
  const isBenefitFilterActive =
    selectedBenefit !== 'todos' && selectedBenefit in BENEFIT_TO_GOAL_MAP;

  const effectiveGoal = isBenefitFilterActive
    ? BENEFIT_TO_GOAL_MAP[selectedBenefit as AndeanBenefitCategory]
    : state.activeGoal;

  // Filtered ingredients: Multi-criteria dynamic search by:
  // a) Name: Common, Scientific, Quechua / Aymara
  // b) Area or Ecological Floor (Todos, Amazonía, Valles, Altiplano)
  // c) Key Nutrients / Functional properties (protein, omega-3, selenium, prebiotic, iron, antioxidant, glucose, etc.)
  const filteredIngredients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = allIngredients.filter((ing) => {
      const matchBenefit =
        selectedBenefit === 'todos' ||
        (ing.specificBenefits && ing.specificBenefits.includes(selectedBenefit as AndeanBenefitCategory));
      const matchCat = selectedCategory === 'todos' || ing.category === selectedCategory;
      const matchWorld = selectedWorld === 'todos' || getEcologicalWorld(ing) === selectedWorld;

      if (!matchBenefit || !matchCat || !matchWorld) {
        return false;
      }

      if (!query) {
        return true;
      }

      // Check Name & origin
      const inCommonName = ing.name.toLowerCase().includes(query);
      const inSciName = ing.scientificName.toLowerCase().includes(query);
      const inNativeName = Boolean(ing.quechuaAymaraName && ing.quechuaAymaraName.toLowerCase().includes(query));
      const inRegion = ing.regionBolivia.toLowerCase().includes(query);
      const inDesc = ing.description.toLowerCase().includes(query);
      const inTradition = ing.culinaryTradition.toLowerCase().includes(query);

      // Check Unified Catalog nutrients & bioactive compound
      const unified = UNIFIED_SUPERFOODS_CATALOG[ing.id];
      let inPositiveNutrients = false;
      let inBioactive = false;
      if (unified) {
        inPositiveNutrients = unified.positiveNutrients.some((n) =>
          n.nutrient.toLowerCase().includes(query) ||
          n.impact.toLowerCase().includes(query) ||
          n.metricValue.toLowerCase().includes(query)
        );
        inBioactive =
          unified.bioactiveCompound.name.toLowerCase().includes(query) ||
          unified.bioactiveCompound.mechanism.toLowerCase().includes(query);
      }

      // Check nutritional profile positives
      const profile = getSuperfoodNutritionalProfile(ing.id);
      const inProfilePositives = profile.positives.some((p) =>
        p.nutrientName.toLowerCase().includes(query) ||
        p.impactLabel.toLowerCase().includes(query) ||
        p.biologicalMechanism.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );

      // Check macros and micros for functional keywords (proteína, hierro, calcio, fibra, omega, etc.)
      const isProteinQuery = query.includes('prote') || query.includes('amino');
      const isIronQuery = query.includes('hierro') || query.includes('iron') || query.includes('anemia');
      const isFiberQuery = query.includes('fibra') || query.includes('digest');
      const isOmegaQuery = query.includes('omega') || query.includes('grasa') || query.includes('lip');
      const isCalciumQuery = query.includes('calcio') || query.includes('hueso');
      const isAntioxidantQuery = query.includes('antiox') || query.includes('antocianina') || query.includes('vitamina c');
      const isGlucoseQuery = query.includes('gluc') || query.includes('diabet') || query.includes('azucar') || query.includes('insul');
      const isPrebioticQuery = query.includes('prebio') || query.includes('microbio') || query.includes('almidon') || query.includes('fos');

      const matchesFunctionalNutrients =
        (isProteinQuery && ing.macros.protein >= 8) ||
        (isIronQuery && ing.micros.ironMg >= 3) ||
        (isFiberQuery && ing.macros.fiber >= 5) ||
        (isCalciumQuery && ing.micros.calciumMg >= 80) ||
        (isAntioxidantQuery && ((ing.micros.vitaminCMg >= 30) || (ing.micros.anthocyaninsMg && ing.micros.anthocyaninsMg > 10))) ||
        (isGlucoseQuery && ing.glycemicIndex <= 45) ||
        (isPrebioticQuery && ing.resistantStarchIndex >= 40);

      return (
        inCommonName ||
        inSciName ||
        inNativeName ||
        inRegion ||
        inDesc ||
        inTradition ||
        inPositiveNutrients ||
        inBioactive ||
        inProfilePositives ||
        matchesFunctionalNutrients
      );
    });

    const targetGoal = effectiveGoal;
    return [...list].sort((a, b) => {
      const scoreA = a.goalAnalyses[targetGoal]?.score ?? 0;
      const scoreB = b.goalAnalyses[targetGoal]?.score ?? 0;
      if (scoreB !== scoreA) {
        return scoreB - scoreA;
      }
      const unlockedA = state.unlockedIngredients.includes(a.id) ? 1 : 0;
      const unlockedB = state.unlockedIngredients.includes(b.id) ? 1 : 0;
      if (unlockedB !== unlockedA) {
        return unlockedB - unlockedA;
      }
      return a.name.localeCompare(b.name);
    });
  }, [allIngredients, selectedBenefit, selectedCategory, selectedWorld, searchQuery, effectiveGoal, state.unlockedIngredients]);

  // Keep selectedIngredient in sync
  const prevGoalRef = useRef(effectiveGoal);
  const prevBenefitRef = useRef(selectedBenefit);

  useEffect(() => {
    const goalChanged = prevGoalRef.current !== effectiveGoal;
    const benefitChanged = prevBenefitRef.current !== selectedBenefit;
    prevGoalRef.current = effectiveGoal;
    prevBenefitRef.current = selectedBenefit;

    if (filteredIngredients.length > 0) {
      if (
        goalChanged ||
        benefitChanged ||
        !selectedIngredient ||
        !filteredIngredients.some((ing) => ing.id === selectedIngredient.id)
      ) {
        setSelectedIngredient(filteredIngredients[0]);
      }
    } else {
      setSelectedIngredient(null);
    }
  }, [filteredIngredients, effectiveGoal, selectedBenefit, selectedIngredient]);

  // Handle direct navigation to a specific ingredient from exploration technical sheet
  useEffect(() => {
    if (initialIngredientId && allIngredients.length > 0) {
      const target = allIngredients.find((ing) => ing.id === initialIngredientId);
      if (target) {
        setSelectedBenefit('todos');
        setSelectedCategory('todos');
        setSelectedWorld('todos');
        setSearchQuery('');
        setSelectedIngredient(target);
        setExpandedCardId(target.id);
        setRadarSelectedIngredients((prev) =>
          prev.some((i) => i.id === target.id) ? prev : [target, ...prev].slice(0, 4)
        );
      }
    }
  }, [initialIngredientId, allIngredients]);

  const handleCardClick = (ing: AndeanIngredient) => {
    haptics.trigger('selection');
    retroAudio.playStepSound();
    setSelectedIngredient(ing);
    setExpandedCardId((prev) => (prev === ing.id ? null : ing.id));
  };

  // Reading the full tarwi sheet is what completes the tarwi challenge
  const registerSheetOpened = (ingredientId: string) => {
    if (ingredientId !== 'tarwi_chocho') return;
    if (!state.completedChallengeIds.includes('reto_tarwi_glucemico')) {
      completeChallenge('reto_tarwi_glucemico');
    }
    checkAndUnlockBadge('protector_tarwi');
  };

  const handleSelectIngredient = (ing: AndeanIngredient, openInQuiz: boolean = false) => {
    setSelectedIngredient(ing);
    setModalIngredient(ing);
    setStartModalInQuiz(openInQuiz);
    setIsModalOpen(true);
    registerSheetOpened(ing.id);
  };

  const handleUnlock = (ing: AndeanIngredient) => {
    handleSelectIngredient(ing, true);
  };

  const handleAddStock = (ingId: string, amount: number = 50, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    haptics.trigger('light');
    retroAudio.playStepSound();
    modifyPantryStock(ingId, amount);
  };

  const handleDecreaseStock = (ingId: string, amount: number = 50, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    haptics.trigger('light');
    modifyPantryStock(ingId, -amount);
  };

  const handleResetFilters = () => {
    haptics.trigger('light');
    setSelectedBenefit('todos');
    setSelectedCategory('todos');
    setSelectedWorld('todos');
    setSearchQuery('');
    setExpandedCardId(null);
  };

  const hasActiveFilters =
    selectedBenefit !== 'todos' ||
    selectedCategory !== 'todos' ||
    selectedWorld !== 'todos' ||
    searchQuery.trim() !== '';

  // Dynamic search query context message
  const resultSummaryText = useMemo(() => {
    const count = filteredIngredients.length;
    const q = searchQuery.trim();
    if (q) {
      return `Mostrando ${count} superalimento${count === 1 ? '' : 's'} para "${q}"`;
    }
    if (selectedWorld !== 'todos') {
      const worldName =
        selectedWorld === 'amazonia'
          ? 'Amazonía & Tierras Bajas'
          : selectedWorld === 'valles'
          ? 'Valles'
          : 'Altiplano';
      return `Mostrando ${count} superalimento${count === 1 ? '' : 's'} de ${worldName}`;
    }
    return `Mostrando ${count} de ${allIngredients.length} superalimentos bolivianos`;
  }, [filteredIngredients.length, searchQuery, selectedWorld, allIngredients.length]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 space-y-6 pb-28 animate-in fade-in duration-300">
      {/* 1. Header Compacto, Limpio y Ergonómico */}
      <div className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-4 sm:p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 aguayo-ribbon" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-serif tracking-tight">
                Alacena Virtual
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold font-mono">
                {state.unlockedIngredients.length} / {allIngredients.length} Desbloqueados
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              Superalimentos autóctonos de Bolivia • Evaluación simplificada con revelación progresiva
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onNavigateToMap && (
              <button
                type="button"
                onClick={onNavigateToMap}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:brightness-110 text-white text-xs font-bold shadow-md transition active:scale-95 cursor-pointer border border-emerald-400/40"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Explorar en Mapa</span>
              </button>
            )}
          </div>
        </div>

        {/* 2. Barra de Búsqueda Multicriterio y Píldoras de Filtro Rápido */}
        <div className="mt-4 pt-3 border-t border-stone-800/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Buscador Multicriterio */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, piso ecológico, proteína, omega-3, hierro..."
              className="w-full rounded-xl bg-[#120f0d] border border-[#2e2621] pl-9 pr-8 py-2 text-xs text-stone-200 placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
              aria-label="Buscar superalimentos por nombre o nutrientes clave"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 p-0.5 cursor-pointer"
                title="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Selector de Pisos Ecológicos en Píldoras Horizontales */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setSelectedWorld('todos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                selectedWorld === 'todos'
                  ? 'bg-amber-500 text-black border-amber-400 shadow-md font-extrabold'
                  : 'bg-[#120f0d] text-stone-400 border-[#2e2621] hover:text-stone-200 hover:bg-[#1a1613]'
              }`}
            >
              <span>🌐</span>
              <span>Todos ({allIngredients.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedWorld('amazonia')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                selectedWorld === 'amazonia'
                  ? 'bg-emerald-950 text-emerald-200 border-emerald-400 ring-2 ring-emerald-500/40 shadow-md'
                  : 'bg-[#120f0d] text-emerald-400/80 border-emerald-900/40 hover:text-emerald-300 hover:bg-[#102018]'
              }`}
            >
              <WorldAmazoniaIcon size={18} glow={selectedWorld === 'amazonia'} />
              <span>Amazonía & Tierras Bajas</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedWorld('valles')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                selectedWorld === 'valles'
                  ? 'bg-amber-950 text-amber-200 border-amber-400 ring-2 ring-amber-500/40 shadow-md'
                  : 'bg-[#120f0d] text-amber-400/80 border-amber-900/40 hover:text-amber-300 hover:bg-[#201810]'
              }`}
            >
              <WorldVallesIcon size={18} glow={selectedWorld === 'valles'} />
              <span>Valles</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedWorld('altiplano')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                selectedWorld === 'altiplano'
                  ? 'bg-rose-950 text-rose-200 border-rose-400 ring-2 ring-rose-500/40 shadow-md'
                  : 'bg-[#120f0d] text-rose-400/80 border-rose-900/40 hover:text-rose-300 hover:bg-[#220d15]'
              }`}
            >
              <WorldAltiplanoIcon size={18} glow={selectedWorld === 'altiplano'} />
              <span>Altiplano</span>
            </button>
          </div>
        </div>

        {/* Sugerencias de búsqueda rápida por nutriente clave */}
        <div className="mt-3 flex items-center gap-1.5 flex-wrap text-[11px] text-stone-400">
          <span className="font-semibold text-stone-500">Filtro rápido:</span>
          {['Proteína', 'Omega-3', 'Hierro', 'Selenio', 'Prebiótico', 'Antioxidante'].map((tag) => {
            const isTagActive = searchQuery.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  haptics.trigger('light');
                  setSearchQuery((prev) => (prev.toLowerCase() === tag.toLowerCase() ? '' : tag));
                }}
                className={`px-2 py-0.5 rounded-md font-mono text-[10.5px] transition cursor-pointer border ${
                  isTagActive
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-stone-900/60 text-stone-400 border-stone-800 hover:text-stone-200 hover:border-stone-700'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Barra de Estado / Contador Dinámico de Resultados */}
      <div className="flex items-center justify-between text-xs text-stone-400 px-1">
        <span>
          <strong className="text-amber-300">{resultSummaryText}</strong>
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restablecer filtros</span>
          </button>
        )}
      </div>

      {/* 4. Componente Visual D3: Radar Chart de Balance de Macronutrientes Andinos */}
      <AndeanMacronutrientRadar
        selectedIngredients={radarSelectedIngredients}
        allIngredients={allIngredients}
        pantryStock={state.pantryStock}
        onToggleIngredient={handleToggleRadarIngredient}
        onClearSelection={handleClearRadar}
        onSelectPreset={handleSelectRadarPreset}
      />

      {/* 5. Cuadrícula de Tarjetas con Revelación Progresiva (Progressive Disclosure) */}
      {filteredIngredients.length === 0 ? (
        <EmptyState
          title="No se encontraron superalimentos"
          description="No hay superalimentos bolivianos que coincidan con la búsqueda o combinación de filtros activos."
          actionLabel="Restablecer todos los filtros"
          onAction={handleResetFilters}
          secondaryActionLabel={onNavigateToMap ? 'Explorar en el mapa' : undefined}
          onSecondaryAction={onNavigateToMap}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {filteredIngredients.map((ing) => {
            const isUnlocked = state.unlockedIngredients.includes(ing.id);
            const stockGrams = state.pantryStock[ing.id] || 0;
            const profile = getSuperfoodNutritionalProfile(ing.id);
            const unifiedData = getUnifiedSuperfoodData(ing.id);
            const isExpanded = expandedCardId === ing.id;

            // Short summary (1 or 2 lines) of key value
            const shortSummary =
              unifiedData?.positiveNutrients?.[0]?.impact ||
              profile.positives[0]?.impactLabel ||
              ing.description;

            return (
              <motion.article
                key={ing.id}
                layout
                onClick={() => handleCardClick(ing)}
                className={`w-full rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-[#181310] border-amber-500/70 shadow-2xl ring-1 ring-amber-500/30'
                    : isUnlocked
                    ? 'bg-[#14110f] hover:bg-[#1a1512] border-[#2b231d] hover:border-amber-500/40 shadow-md'
                    : 'bg-[#120f0d] hover:bg-[#161210] border-stone-800/80 opacity-90 shadow-xs'
                }`}
                aria-expanded={isExpanded}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(ing);
                  }
                }}
              >
                {/* Aguayo top thin line for unlocked items */}
                <div
                  className={`h-1 w-full ${
                    isUnlocked
                      ? 'bg-gradient-to-r from-amber-600 via-rose-600 to-emerald-600'
                      : 'bg-stone-800'
                  }`}
                />

                {/* VISTA POR DEFECTO: RADICALMENTE SIMPLIFICADA */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                  <div className="flex items-start gap-3.5">
                    {/* Imagen / Ícono Nítido del Producto */}
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/95 border border-stone-200/40 p-1.5 shadow-xs flex items-center justify-center shrink-0 relative overflow-hidden group ${
                        !isUnlocked ? 'grayscale contrast-90 opacity-80' : ''
                      }`}
                    >
                      {ing.imageUrl ? (
                        <img
                          src={ing.imageUrl}
                          alt={ing.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <span className="text-3xl">{ing.imageEmoji || '🌿'}</span>
                      )}

                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center backdrop-blur-[1px]">
                          <Lock className="w-5 h-5 text-amber-300 drop-shadow-md" />
                        </div>
                      )}
                    </div>

                    {/* Nombre Común, Nombre Científico / Originario y Descripción Sintética */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono font-semibold bg-stone-900 border border-stone-700 text-stone-300">
                          {profile.altitudeDisplay}
                        </span>
                        {ing.isEndemicBolivia && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-950/70 border border-amber-500/30 text-amber-300">
                            🇧🇴 Endémico
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-stone-100 font-serif tracking-tight mt-1 leading-tight truncate">
                        {ing.name}
                      </h3>

                      <p className="text-[11px] text-stone-400 italic font-mono truncate mt-0.5">
                        {ing.scientificName}
                        {ing.quechuaAymaraName ? ` • ${ing.quechuaAymaraName}` : ''}
                      </p>

                      {/* Descripción sintética de 1 o 2 líneas sobre su valor principal */}
                      <p className="text-xs text-stone-300 mt-2 line-clamp-2 leading-relaxed">
                        {shortSummary}
                      </p>
                    </div>
                  </div>

                  {/* Fila de Acción Directa: Botón Cocinar / Desafiar + Botón Radar + Indicador de expansión */}
                  <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-2">
                    {/* Botones de Acción Directa */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {isUnlocked ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            retroAudio.playStepSound();
                            haptics.trigger('selection');
                            if (onSelectIngredientForCooking) {
                              onSelectIngredientForCooking(ing.id);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer touch-manipulation"
                          title="Usar en Cocina Interactiva"
                        >
                          <ChefHat className="w-3.5 h-3.5" />
                          <span>Cocinar</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnlock(ing);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer touch-manipulation border border-emerald-400/40"
                          title="Resolver trivia para recolectar"
                        >
                          <Unlock className="w-3.5 h-3.5 text-emerald-200" />
                          <span>Desafiar (+150 XP)</span>
                        </button>
                      )}

                      {/* Botón de Selección para el Radar de Macronutrientes */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleRadarIngredient(ing);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                          radarSelectedIngredients.some((i) => i.id === ing.id)
                            ? 'bg-amber-500/25 text-amber-300 border-amber-500/60 shadow-xs ring-1 ring-amber-400/40'
                            : 'bg-stone-900/80 text-stone-400 border-stone-800 hover:text-stone-200 hover:border-stone-700'
                        }`}
                        title={
                          radarSelectedIngredients.some((i) => i.id === ing.id)
                            ? `Quitar ${ing.name} del radar de macronutrientes`
                            : `Añadir ${ing.name} al radar de macronutrientes`
                        }
                        aria-pressed={radarSelectedIngredients.some((i) => i.id === ing.id)}
                      >
                        <Scale className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="text-[11px]">
                          {radarSelectedIngredients.some((i) => i.id === ing.id) ? 'En Radar ✓' : '+ Radar'}
                        </span>
                      </button>
                    </div>

                    {/* Botón / Indicador de Expansión Progresiva */}
                    <div className="flex items-center gap-1.5 text-xs text-amber-400/90 font-medium shrink-0">
                      <span className="text-[11px] hidden sm:inline">
                        {isExpanded ? 'Menos detalles' : 'Ver ficha y ración'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-amber-300' : 'text-stone-400'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* ESTADO EXPANDIDO (PROGRESSIVE DISCLOSURE INLINE) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="border-t border-[#3a2f27] bg-[#120e0b] px-4 sm:px-5 py-4 space-y-4 overflow-hidden"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Score Ancestral & Grupo NOVA 1 */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-[#1a1410] border border-amber-500/30">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-300 font-mono font-black text-sm">
                            {profile.globalAncestralScore}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-stone-200 block">
                              Score Ancestral ({profile.globalAncestralScore}/100)
                            </span>
                            <span className="text-[10px] text-emerald-400 font-mono">
                              {profile.scoreLabel} • NRF 9.3
                            </span>
                          </div>
                        </div>

                        <span className="px-2 py-1 rounded bg-stone-900 border border-stone-700 text-stone-300 text-[10px] font-mono">
                          NOVA 1 Natural
                        </span>
                      </div>

                      {/* Semáforo de Densidad Nutricional NRF 9.3 */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-stone-300">
                          <span className="flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Semáforo Nutricional NRF 9.3</span>
                          </span>
                          <span className="text-[10px] text-stone-500 font-mono">
                            Base 100g
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          {profile.positives.slice(0, 3).map((item) => (
                            <div
                              key={item.id}
                              className="p-2.5 rounded-lg bg-[#181310] border border-stone-800 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0 flex-1">
                                <span className="font-bold text-stone-200 block truncate">
                                  {item.nutrientName}
                                </span>
                                <span className="text-[11px] text-stone-400 block truncate">
                                  {item.impactLabel}
                                </span>
                              </div>
                              <span className="px-2 py-0.5 rounded font-mono font-bold text-[10.5px] bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 shrink-0">
                                {item.metricValue}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sinergia Culinaria Ancestral */}
                      <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/40 via-[#1b1511] to-emerald-950/40 border border-amber-500/30 flex items-start gap-2.5">
                        <span className="text-xl shrink-0 mt-0.5">
                          {profile.ancestralSynergy.pairEmoji}
                        </span>
                        <div className="text-xs space-y-0.5">
                          <span className="font-bold text-amber-300 block">
                            {profile.ancestralSynergy.headline}
                          </span>
                          <p className="text-stone-300 text-[11.5px] leading-snug">
                            {unifiedData?.practicalUsage || profile.ancestralSynergy.recommendation}
                          </p>
                        </div>
                      </div>

                      {/* Selector de Ración de Alacena (+50g / -50g) */}
                      {isUnlocked && (
                        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-950 border border-stone-800">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <div>
                              <span className="text-xs font-bold text-stone-200 block">
                                Ración en Alacena
                              </span>
                              <span className="text-[10.5px] text-stone-400">
                                Stock disponible
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => handleDecreaseStock(ing.id, 50, e)}
                              disabled={stockGrams <= 0}
                              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${
                                stockGrams <= 0
                                  ? 'bg-stone-900 border-stone-800 text-stone-600 cursor-not-allowed'
                                  : 'bg-stone-800 hover:bg-stone-700 border-stone-700 text-stone-200 cursor-pointer active:scale-95'
                              }`}
                              title="Restar 50g"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>

                            <div className="px-2.5 py-1 rounded-lg bg-[#14110f] border border-stone-700/80 min-w-[60px] text-center font-mono">
                              <span className="text-xs font-black text-emerald-400">
                                {stockGrams}g
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleAddStock(ing.id, 50, e)}
                              className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 cursor-pointer flex items-center justify-center transition active:scale-95"
                              title="Sumar 50g"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Enlace a "Mayor Información" en Modal en Cascada */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          retroAudio.playCollectSound();
                          haptics.trigger('selection');
                          setActiveCascadeModalId(ing.id);
                          registerSheetOpened(ing.id);
                        }}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#191410] hover:bg-[#221b16] border border-amber-500/40 text-amber-300 hover:text-amber-200 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        <span>Mayor Información (Ficha Completa & Fitoquímicos) →</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Modal en Cascada Completo (UnifiedProductCardCascade) al pulsar "Mayor Información" */}
      <AnimatePresence>
        {activeCascadeModalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            <div
              className="absolute inset-0"
              onClick={() => setActiveCascadeModalId(null)}
            />
            <div className="relative w-full max-w-2xl bg-[#120f0d] border-2 border-amber-500/60 rounded-3xl p-4 sm:p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-800">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  Ficha Técnica Completa • NutriAndina
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCascadeModalId(null)}
                  className="p-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-700 transition cursor-pointer"
                  aria-label="Cerrar modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <UnifiedProductCardCascade
                foodId={activeCascadeModalId}
                isUnlocked={state.unlockedIngredients.includes(activeCascadeModalId)}
                mode="pantry"
                pantryStockGrams={state.pantryStock[activeCascadeModalId] || 0}
                onAddStock={(grams) => handleAddStock(activeCascadeModalId, grams)}
                onDecreaseStock={(grams) => handleDecreaseStock(activeCascadeModalId, grams)}
                onChallengeGuardian={() => {
                  const target = allIngredients.find((i) => i.id === activeCascadeModalId);
                  if (target) {
                    setActiveCascadeModalId(null);
                    handleUnlock(target);
                  }
                }}
                onNavigateToKitchen={(ingId) => {
                  setActiveCascadeModalId(null);
                  if (onSelectIngredientForCooking) {
                    onSelectIngredientForCooking(ingId);
                  }
                }}
                onNavigateToAdventure={() => {
                  setActiveCascadeModalId(null);
                  if (onNavigateToMap) onNavigateToMap();
                }}
                onOpenCodex={() => {
                  const target = allIngredients.find((i) => i.id === activeCascadeModalId);
                  if (target) {
                    setActiveCascadeModalId(null);
                    handleSelectIngredient(target);
                  }
                }}
              />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Ventana Emergente de Propiedades & Reto de 3 Preguntas para Desbloqueo Final */}
      <SuperfoodDetailModal
        ingredient={modalIngredient}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectForCooking={onSelectIngredientForCooking}
        startInQuizMode={startModalInQuiz}
        activeBenefitFilter={selectedBenefit}
        onSelectBenefitFilter={(benefitId) => setSelectedBenefit(benefitId)}
      />
    </div>
  );
};

