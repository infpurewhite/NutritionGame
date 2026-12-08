import React, { useState, useMemo, useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Info,
  Layers,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Check,
  Plus,
  X,
  Flame,
  Activity,
  Heart,
  ShieldCheck,
  Zap,
  Scale,
  Maximize2,
  Eye,
} from 'lucide-react';
import { AndeanIngredient } from '../types/nutrition';
import { haptics } from '../utils/haptics';

export interface RadarAxis {
  key: 'protein' | 'carbs' | 'fiber' | 'fats' | 'minerals' | 'calories';
  label: string;
  shortLabel: string;
  unit: string;
  maxRef: number;
  description: string;
  color: string;
}

export const RADAR_AXES: RadarAxis[] = [
  {
    key: 'protein',
    label: 'Proteínas',
    shortLabel: 'Proteína',
    unit: 'g',
    maxRef: 45, // Tarwi achieves ~44.3g / 100g
    description: 'Reparación muscular y oxigenación celular en altura',
    color: '#10b981', // Emerald
  },
  {
    key: 'carbs',
    label: 'Carbohidratos',
    shortLabel: 'Carbohidratos',
    unit: 'g',
    maxRef: 75, // Chuño & Camote ~70-77g / 100g
    description: 'Energía celular sostenida de bajo índice glucémico',
    color: '#f59e0b', // Amber
  },
  {
    key: 'fiber',
    label: 'Fibra Dietética',
    shortLabel: 'Fibra',
    unit: 'g',
    maxRef: 35, // Chía ~34g, Cañahua ~19g / 100g
    description: 'Salud intestinal, microbioma y saciedad prolongada',
    color: '#06b6d4', // Cyan
  },
  {
    key: 'fats',
    label: 'Grasas Saludables',
    shortLabel: 'Lípidos',
    unit: 'g',
    maxRef: 50, // Sacha Inchi ~49g / 100g
    description: 'Ácidos grasos insaturados Omega 3-6-9 y neuroprotección',
    color: '#ec4899', // Rose/Pink
  },
  {
    key: 'minerals',
    label: 'Densidad Mineral',
    shortLabel: 'Minerales',
    unit: 'pts',
    maxRef: 100, // Composite iron, calcium, magnesium & antioxidants
    description: 'Hierro para hemoglobina andina y calcio para densidad ósea',
    color: '#8b5cf6', // Purple
  },
  {
    key: 'calories',
    label: 'Energía Kcal',
    shortLabel: 'Energía',
    unit: 'kcal',
    maxRef: 500, // Sacha inchi ~560, Quinua ~368 kcal
    description: 'Densidad energética por ración estándar de 100g',
    color: '#f97316', // Orange
  },
];

// High-contrast andean color palette for multi-ingredient comparison
export const INGREDIENT_COLORS = [
  '#f59e0b', // Amber gold (Quinua Real)
  '#10b981', // Emerald green (Tarwi)
  '#06b6d4', // Cyan blue (Sacha Inchi)
  '#ec4899', // Vibrant Rose (Cañahua)
  '#8b5cf6', // Violet (Amaranto / Maca)
  '#f97316', // Warm Orange (Camote)
  '#a855f7', // Purple (Maíz Morado)
  '#14b8a6', // Teal (Chía)
];

interface AndeanMacronutrientRadarProps {
  selectedIngredients: AndeanIngredient[];
  allIngredients: AndeanIngredient[];
  pantryStock: Record<string, number>;
  onToggleIngredient: (ingredient: AndeanIngredient) => void;
  onClearSelection: () => void;
  onSelectPreset: (ingredientIds: string[]) => void;
}

export const AndeanMacronutrientRadar: React.FC<AndeanMacronutrientRadarProps> = ({
  selectedIngredients,
  allIngredients,
  pantryStock,
  onToggleIngredient,
  onClearSelection,
  onSelectPreset,
}) => {
  const [viewMode, setViewMode] = useState<'comparison' | 'combined'>('comparison');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [hoveredAxis, setHoveredAxis] = useState<RadarAxis | null>(null);
  const [hoveredIngredientId, setHoveredIngredientId] = useState<string | null>(null);
  const [isIngredientSelectorOpen, setIsIngredientSelectorOpen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 380, height: 340 });

  // Handle responsive resize of radar canvas
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        // Keep proportional square/sub-square
        const targetW = Math.max(300, Math.min(520, w));
        const targetH = Math.max(280, Math.min(420, targetW * 0.88));
        setDimensions({ width: targetW, height: targetH });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Compute mineral density score (0 to 100)
  const calculateMineralScore = (ing: AndeanIngredient): number => {
    const ironScore = Math.min(50, ((ing.micros.ironMg || 0) / 14) * 50);
    const calciumScore = Math.min(30, ((ing.micros.calciumMg || 0) / 800) * 30);
    const magnesiumScore = Math.min(20, ((ing.micros.magnesiumMg || 0) / 400) * 20);
    const antioxBonus = ing.micros.anthocyaninsMg && ing.micros.anthocyaninsMg > 15 ? 10 : 0;
    return Math.min(100, Math.round(ironScore + calciumScore + magnesiumScore + antioxBonus));
  };

  // Get normalized metric value (0 to 1) for a specific axis
  const getAxisNormalized = (ing: AndeanIngredient, axis: RadarAxis): number => {
    let rawVal = 0;
    switch (axis.key) {
      case 'protein':
        rawVal = ing.macros.protein;
        break;
      case 'carbs':
        rawVal = ing.macros.carbohydrates;
        break;
      case 'fiber':
        rawVal = ing.macros.fiber;
        break;
      case 'fats':
        rawVal = ing.macros.fats;
        break;
      case 'minerals':
        rawVal = calculateMineralScore(ing);
        break;
      case 'calories':
        rawVal = ing.macros.calories;
        break;
    }
    return Math.min(1, Math.max(0.04, rawVal / axis.maxRef));
  };

  // Get raw formatted value with unit
  const getAxisRawDisplay = (ing: AndeanIngredient, axis: RadarAxis): string => {
    switch (axis.key) {
      case 'protein':
        return `${ing.macros.protein}g`;
      case 'carbs':
        return `${ing.macros.carbohydrates}g`;
      case 'fiber':
        return `${ing.macros.fiber}g`;
      case 'fats':
        return `${ing.macros.fats}g`;
      case 'minerals':
        return `${calculateMineralScore(ing)} pts`;
      case 'calories':
        return `${ing.macros.calories} kcal`;
    }
  };

  // Compute composite aggregated values for Combined Mode
  const combinedStats = useMemo(() => {
    if (selectedIngredients.length === 0) {
      return {
        protein: 0,
        carbs: 0,
        fiber: 0,
        fats: 0,
        minerals: 0,
        calories: 0,
        glycemicIndex: 0,
        macroCalories: { protein: 0, carbs: 0, fats: 0, total: 0 },
        percentages: { protein: 0, carbs: 0, fats: 0 },
      };
    }

    const n = selectedIngredients.length;
    let sumProtein = 0;
    let sumCarbs = 0;
    let sumFiber = 0;
    let sumFats = 0;
    let sumMinerals = 0;
    let sumCalories = 0;
    let sumGI = 0;

    for (const ing of selectedIngredients) {
      sumProtein += ing.macros.protein;
      sumCarbs += ing.macros.carbohydrates;
      sumFiber += ing.macros.fiber;
      sumFats += ing.macros.fats;
      sumMinerals += calculateMineralScore(ing);
      sumCalories += ing.macros.calories;
      sumGI += ing.glycemicIndex || 35;
    }

    const avgProtein = +(sumProtein / n).toFixed(1);
    const avgCarbs = +(sumCarbs / n).toFixed(1);
    const avgFiber = +(sumFiber / n).toFixed(1);
    const avgFats = +(sumFats / n).toFixed(1);
    const avgMinerals = Math.round(sumMinerals / n);
    const avgCalories = Math.round(sumCalories / n);
    const avgGI = Math.round(sumGI / n);

    // Kcal breakdown: Protein = 4 kcal/g, Carbs = 4 kcal/g, Fats = 9 kcal/g
    const kcalProt = avgProtein * 4;
    const kcalCarb = avgCarbs * 4;
    const kcalFat = avgFats * 9;
    const totalMacroKcal = Math.max(1, kcalProt + kcalCarb + kcalFat);

    return {
      protein: avgProtein,
      carbs: avgCarbs,
      fiber: avgFiber,
      fats: avgFats,
      minerals: avgMinerals,
      calories: avgCalories,
      glycemicIndex: avgGI,
      macroCalories: { protein: kcalProt, carbs: kcalCarb, fats: kcalFat, total: totalMacroKcal },
      percentages: {
        protein: Math.round((kcalProt / totalMacroKcal) * 100),
        carbs: Math.round((kcalCarb / totalMacroKcal) * 100),
        fats: Math.round((kcalFat / totalMacroKcal) * 100),
      },
    };
  }, [selectedIngredients]);

  // Andean Nutritional Interpretation
  const andeanVerdict = useMemo(() => {
    if (selectedIngredients.length === 0) {
      return {
        title: 'Selecciona superalimentos',
        description: 'Elige uno o varios ingredientes de tu alacena para calcular su balance de macronutrientes andino.',
        tag: 'Alacena vacía',
        tagColor: 'text-stone-400 bg-stone-900 border-stone-800',
      };
    }

    if (combinedStats.protein >= 20) {
      return {
        title: 'Perfil Hiperproteico Andino',
        description: 'Excelente aporte de aminoácidos esenciales y lisina para oxigenación y regeneración tisular en altura.',
        tag: 'Alto en Proteína',
        tagColor: 'text-emerald-400 bg-emerald-950/80 border-emerald-500/40',
      };
    }

    if (combinedStats.fiber >= 12) {
      return {
        title: 'Potencia Prebiótica Ancestral',
        description: 'Rico en almidón resistente y fibra soluble para nutrir la microbiota andina y regular la glucemia.',
        tag: 'Alto en Fibra',
        tagColor: 'text-cyan-400 bg-cyan-950/80 border-cyan-500/40',
      };
    }

    if (combinedStats.fats >= 18) {
      return {
        title: 'Lípidos Cardioprotectores Omega 3-6',
        description: 'Predominancia de ácidos grasos mono y poliinsaturados antiinflamatorios procedentes de la cuenca amazónica y andina.',
        tag: 'Grasas Saludables',
        tagColor: 'text-rose-400 bg-rose-950/80 border-rose-500/40',
      };
    }

    return {
      title: 'Energía Compleja de Liberación Lenta',
      description: 'Matriz de carbohidratos complejos de absorción gradual que previene picos de insulina y mantiene la vitalidad.',
      tag: 'Energía Estable',
      tagColor: 'text-amber-400 bg-amber-950/80 border-amber-500/40',
    };
  }, [selectedIngredients.length, combinedStats]);

  // D3 Geometry Calculations
  const { centerX, centerY, radius, rings, angleSlice } = useMemo(() => {
    const { width, height } = dimensions;
    const cX = width / 2;
    const cY = height / 2;
    const r = Math.min(cX, cY) - 50; // Leave 50px margin for labels
    const nAxes = RADAR_AXES.length;
    const slice = (Math.PI * 2) / nAxes;
    const levelRings = [0.2, 0.4, 0.6, 0.8, 1.0];
    return {
      centerX: cX,
      centerY: cY,
      radius: Math.max(70, r),
      rings: levelRings,
      angleSlice: slice,
    };
  }, [dimensions]);

  // Generate radial coordinate from axis index and normalized value
  const getCoordinates = (axisIndex: number, normalizedValue: number) => {
    const angle = angleSlice * axisIndex - Math.PI / 2; // Start top
    const dist = radius * normalizedValue;
    return {
      x: centerX + Math.cos(angle) * dist,
      y: centerY + Math.sin(angle) * dist,
    };
  };

  // Generate SVG polygon points for an ingredient
  const getIngredientPolygonPoints = (ing: AndeanIngredient): string => {
    return RADAR_AXES.map((axis, i) => {
      const val = getAxisNormalized(ing, axis);
      const { x, y } = getCoordinates(i, val);
      return `${x},${y}`;
    }).join(' ');
  };

  // Generate SVG polygon points for the Combined blend
  const combinedPolygonPoints = useMemo(() => {
    if (selectedIngredients.length === 0) return '';
    return RADAR_AXES.map((axis, i) => {
      let rawVal = 0;
      switch (axis.key) {
        case 'protein':
          rawVal = combinedStats.protein;
          break;
        case 'carbs':
          rawVal = combinedStats.carbs;
          break;
        case 'fiber':
          rawVal = combinedStats.fiber;
          break;
        case 'fats':
          rawVal = combinedStats.fats;
          break;
        case 'minerals':
          rawVal = combinedStats.minerals;
          break;
        case 'calories':
          rawVal = combinedStats.calories;
          break;
      }
      const norm = Math.min(1, Math.max(0.04, rawVal / axis.maxRef));
      const { x, y } = getCoordinates(i, norm);
      return `${x},${y}`;
    }).join(' ');
  }, [selectedIngredients, combinedStats, radius, centerX, centerY, angleSlice]);

  return (
    <section
      aria-label="Balance de Macronutrientes Andinos"
      className="w-full rounded-3xl bg-[#14100d] border border-[#2e241c] shadow-xl overflow-hidden text-stone-100 transition-all duration-300"
    >
      {/* Andean Ribbon Header */}
      <div className="h-1.5 w-full aguayo-ribbon" />

      {/* Main Bar / Header */}
      <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#281f18] bg-[#17120e]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-600 via-rose-600 to-emerald-600 p-0.5 shadow-md shrink-0 flex items-center justify-center">
            <div className="w-full h-full bg-[#14100d] rounded-[14px] flex items-center justify-center">
              <Scale className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black font-serif text-stone-100 tracking-tight">
                Balance de Macronutrientes Andinos
              </h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${andeanVerdict.tagColor}`}>
                {andeanVerdict.tag}
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              Visualización con D3 del equilibrio de proteínas, carbohidratos, fibra y micronutrientes
            </p>
          </div>
        </div>

        {/* View Controls & Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap self-end md:self-auto">
          {/* View Mode Toggle: Comparativo vs Combinado */}
          <div className="flex items-center p-1 rounded-xl bg-[#0d0a08] border border-[#2b211a]">
            <button
              type="button"
              onClick={() => {
                haptics.trigger('selection');
                setViewMode('comparison');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === 'comparison'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-extrabold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Comparar
            </button>
            <button
              type="button"
              onClick={() => {
                haptics.trigger('selection');
                setViewMode('combined');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === 'combined'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-extrabold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Mezcla / Balance
            </button>
          </div>

          {/* Toggle Expand / Collapse */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="p-2 rounded-xl bg-[#1b1511] hover:bg-[#251d17] border border-[#382b22] text-stone-300 hover:text-white transition cursor-pointer"
            title={isExpanded ? 'Plegar radar' : 'Desplegar radar'}
            aria-expanded={isExpanded}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Body */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {/* Top Toolbar: Selected Ingredients Chips & Presets */}
            <div className="p-3 sm:px-5 bg-[#100d0a] border-b border-[#241c16] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Active Selection Chips */}
              <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                <span className="text-xs font-semibold text-stone-400 shrink-0">
                  Seleccionados ({selectedIngredients.length}):
                </span>

                {selectedIngredients.length === 0 ? (
                  <span className="text-xs text-amber-300/80 italic">
                    Ninguno. Toca un ingrediente abajo o elige un preset:
                  </span>
                ) : (
                  selectedIngredients.map((ing, idx) => {
                    const color = INGREDIENT_COLORS[idx % INGREDIENT_COLORS.length];
                    const isHovered = hoveredIngredientId === ing.id;

                    return (
                      <span
                        key={ing.id}
                        onMouseEnter={() => setHoveredIngredientId(ing.id)}
                        onMouseLeave={() => setHoveredIngredientId(null)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition border ${
                          isHovered
                            ? 'ring-2 ring-amber-400 bg-stone-900 text-white'
                            : 'bg-[#181310] text-stone-200 border-[#382c22]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                        <span className="truncate max-w-[110px]">{ing.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            haptics.trigger('light');
                            onToggleIngredient(ing);
                          }}
                          className="p-0.5 hover:text-rose-400 text-stone-400 transition cursor-pointer"
                          title={`Quitar ${ing.name}`}
                          aria-label={`Quitar ${ing.name} del radar`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })
                )}
              </div>

              {/* Quick Presets & Clear */}
              <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectPreset(['quinua_real', 'tarwi_chocho', 'canahua'])}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-bold transition cursor-pointer"
                >
                  🌾 Trilogía Andina
                </button>

                <button
                  type="button"
                  onClick={() => onSelectPreset(['sacha_inchi', 'castana_amazonica', 'acai_boliviano'])}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold transition cursor-pointer"
                >
                  🌿 Poder Amazónico
                </button>

                {Object.keys(pantryStock).filter((id) => pantryStock[id] > 0).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const stockedIds = Object.keys(pantryStock).filter((id) => pantryStock[id] > 0);
                      onSelectPreset(stockedIds);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold transition cursor-pointer"
                  >
                    📦 Mi Alacena ({Object.keys(pantryStock).filter((id) => pantryStock[id] > 0).length})
                  </button>
                )}

                {selectedIngredients.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="px-2 py-1 rounded-lg hover:bg-rose-950/40 text-stone-400 hover:text-rose-300 text-[11px] transition flex items-center gap-1 cursor-pointer"
                    title="Limpiar selección"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Limpiar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Main Content Grid: D3 SVG Radar (Left/Center) + Andean Nutrition Insights (Right) */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Columna Izquierda: Radar Chart SVG con D3 */}
              <div
                ref={containerRef}
                className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[300px]"
              >
                <svg
                  width={dimensions.width}
                  height={dimensions.height}
                  className="overflow-visible select-none drop-shadow-md"
                  role="img"
                  aria-label="Gráfico de radar de macronutrientes andinos"
                >
                  <defs>
                    {/* Radial background glow */}
                    <radialGradient id="andeanRadarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#d97706" stopOpacity="0.12" />
                      <stop offset="70%" stopColor="#10b981" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>

                    {/* Gradient for Combined Blend Mode */}
                    <linearGradient id="combinedPolygonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
                      <stop offset="50%" stopColor="#10b981" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>

                  {/* Circular/Polygonal Ambient Glow */}
                  <circle cx={centerX} cy={centerY} r={radius} fill="url(#andeanRadarGlow)" />

                  {/* Concentric Web Rings (20%, 40%, 60%, 80%, 100%) */}
                  {rings.map((ringPct, ringIdx) => {
                    const ringRadius = radius * ringPct;
                    const ringPoints = RADAR_AXES.map((_, i) => {
                      const angle = angleSlice * i - Math.PI / 2;
                      const x = centerX + Math.cos(angle) * ringRadius;
                      const y = centerY + Math.sin(angle) * ringRadius;
                      return `${x},${y}`;
                    }).join(' ');

                    return (
                      <g key={ringPct}>
                        <polygon
                          points={ringPoints}
                          fill={ringIdx % 2 === 0 ? '#1b1511' : '#14100c'}
                          fillOpacity="0.45"
                          stroke="#382b21"
                          strokeWidth="1"
                          strokeDasharray={ringIdx === rings.length - 1 ? 'none' : '2,2'}
                        />
                        {/* Ring Percentage Label */}
                        <text
                          x={centerX + 4}
                          y={centerY - ringRadius + 10}
                          fill="#78716c"
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {Math.round(ringPct * 100)}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Radial Axis Spokes */}
                  {RADAR_AXES.map((axis, i) => {
                    const angle = angleSlice * i - Math.PI / 2;
                    const endX = centerX + Math.cos(angle) * radius;
                    const endY = centerY + Math.sin(angle) * radius;
                    const isHovered = hoveredAxis?.key === axis.key;

                    return (
                      <g key={axis.key}>
                        <line
                          x1={centerX}
                          y1={centerY}
                          x2={endX}
                          y2={endY}
                          stroke={isHovered ? axis.color : '#3d3025'}
                          strokeWidth={isHovered ? '2' : '1'}
                          className="transition-colors duration-200"
                        />
                      </g>
                    );
                  })}

                  {/* Polygons for Comparison Mode (Overlay) */}
                  {viewMode === 'comparison' &&
                    selectedIngredients.map((ing, idx) => {
                      const color = INGREDIENT_COLORS[idx % INGREDIENT_COLORS.length];
                      const points = getIngredientPolygonPoints(ing);
                      const isHovered = hoveredIngredientId === ing.id;
                      const isAnyHovered = Boolean(hoveredIngredientId);
                      const opacity = isHovered ? 0.95 : isAnyHovered ? 0.35 : 0.75;
                      const fillOpacity = isHovered ? 0.35 : isAnyHovered ? 0.1 : 0.22;

                      return (
                        <g
                          key={ing.id}
                          className="cursor-pointer transition-opacity duration-200"
                          onMouseEnter={() => setHoveredIngredientId(ing.id)}
                          onMouseLeave={() => setHoveredIngredientId(null)}
                        >
                          <polygon
                            points={points}
                            fill={color}
                            fillOpacity={fillOpacity}
                            stroke={color}
                            strokeWidth={isHovered ? '3' : '2'}
                            strokeLinejoin="round"
                            className="transition-all duration-200"
                          />

                          {/* Data points on vertices */}
                          {RADAR_AXES.map((axis, aIdx) => {
                            const val = getAxisNormalized(ing, axis);
                            const { x, y } = getCoordinates(aIdx, val);

                            return (
                              <circle
                                key={`${ing.id}-${axis.key}`}
                                cx={x}
                                cy={y}
                                r={isHovered ? 5 : 3.5}
                                fill={color}
                                stroke="#14100d"
                                strokeWidth="2"
                                className="transition-all duration-200"
                              />
                            );
                          })}
                        </g>
                      );
                    })}

                  {/* Polygon for Combined Blend Mode */}
                  {viewMode === 'combined' && selectedIngredients.length > 0 && (
                    <g>
                      <polygon
                        points={combinedPolygonPoints}
                        fill="url(#combinedPolygonGrad)"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                        className="transition-all duration-300"
                      />

                      {/* Vertices */}
                      {RADAR_AXES.map((axis, aIdx) => {
                        let rawVal = 0;
                        switch (axis.key) {
                          case 'protein':
                            rawVal = combinedStats.protein;
                            break;
                          case 'carbs':
                            rawVal = combinedStats.carbs;
                            break;
                          case 'fiber':
                            rawVal = combinedStats.fiber;
                            break;
                          case 'fats':
                            rawVal = combinedStats.fats;
                            break;
                          case 'minerals':
                            rawVal = combinedStats.minerals;
                            break;
                          case 'calories':
                            rawVal = combinedStats.calories;
                            break;
                        }
                        const norm = Math.min(1, Math.max(0.04, rawVal / axis.maxRef));
                        const { x, y } = getCoordinates(aIdx, norm);

                        return (
                          <circle
                            key={`combined-${axis.key}`}
                            cx={x}
                            cy={y}
                            r={5}
                            fill="#f59e0b"
                            stroke="#14100d"
                            strokeWidth="2"
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* Axis Outer Labels & Interactive Targets */}
                  {RADAR_AXES.map((axis, i) => {
                    const angle = angleSlice * i - Math.PI / 2;
                    const labelDist = radius + 26;
                    const lx = centerX + Math.cos(angle) * labelDist;
                    const ly = centerY + Math.sin(angle) * labelDist;
                    const isHovered = hoveredAxis?.key === axis.key;

                    // Text anchor alignment based on quadrant
                    const textAnchor =
                      Math.abs(Math.cos(angle)) < 0.2
                        ? 'middle'
                        : Math.cos(angle) > 0
                        ? 'start'
                        : 'end';

                    return (
                      <g
                        key={axis.key}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredAxis(axis)}
                        onMouseLeave={() => setHoveredAxis(null)}
                      >
                        {/* Hover halo */}
                        <circle
                          cx={lx}
                          cy={ly}
                          r={18}
                          fill={isHovered ? axis.color : 'transparent'}
                          fillOpacity="0.15"
                        />

                        {/* Axis Title */}
                        <text
                          x={lx}
                          y={ly - 4}
                          textAnchor={textAnchor}
                          fill={isHovered ? axis.color : '#e7e5e4'}
                          fontSize="11"
                          fontWeight="bold"
                          className="transition-colors duration-200"
                        >
                          {axis.label}
                        </text>

                        {/* Benchmark subtext */}
                        <text
                          x={lx}
                          y={ly + 8}
                          textAnchor={textAnchor}
                          fill="#a8a29e"
                          fontSize="9"
                          fontFamily="monospace"
                        >
                          máx {axis.maxRef}
                          {axis.unit}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Interactive Tooltip when hovering over an axis or ingredient */}
                <div className="mt-2 text-center h-7 flex items-center justify-center">
                  {hoveredAxis ? (
                    <span className="text-xs text-amber-300 font-mono flex items-center gap-1.5 animate-in fade-in">
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <strong>{hoveredAxis.label}:</strong> {hoveredAxis.description}
                    </span>
                  ) : hoveredIngredientId ? (
                    <span className="text-xs text-stone-300 font-mono animate-in fade-in">
                      Resaltando:{' '}
                      <strong className="text-amber-400">
                        {allIngredients.find((i) => i.id === hoveredIngredientId)?.name}
                      </strong>
                    </span>
                  ) : (
                    <span className="text-[11px] text-stone-500 font-mono">
                      Pasa el cursor sobre los ejes o ingredientes para ver detalles nutricionales
                    </span>
                  )}
                </div>
              </div>

              {/* Columna Derecha: Panel de Diagnóstico & Balance de Macronutrientes */}
              <div className="lg:col-span-5 space-y-4">
                {/* Diagnóstico Andino */}
                <div className="p-4 rounded-2xl bg-[#1b1511] border border-[#33261d] space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Diagnóstico de la Selección</span>
                  </div>
                  <h4 className="text-sm font-black text-stone-100 font-serif">
                    {andeanVerdict.title}
                  </h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {andeanVerdict.description}
                  </p>
                </div>

                {/* Distribución Calórica de Macronutrientes (4-4-9 Kcal Ratio) */}
                <div className="p-4 rounded-2xl bg-[#16110e] border border-[#2c221a] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-200">Distribución Calórica (%)</span>
                    <span className="font-mono text-[11px] text-amber-400 font-bold">
                      ~{combinedStats.calories} kcal / 100g
                    </span>
                  </div>

                  {/* Multi-segment Progress Bar */}
                  <div className="w-full h-3 rounded-full bg-stone-900 border border-stone-800 overflow-hidden flex shadow-inner">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${combinedStats.percentages.protein}%` }}
                      title={`Proteínas: ${combinedStats.percentages.protein}%`}
                    />
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${combinedStats.percentages.carbs}%` }}
                      title={`Carbohidratos: ${combinedStats.percentages.carbs}%`}
                    />
                    <div
                      className="h-full bg-rose-500 transition-all duration-300"
                      style={{ width: `${combinedStats.percentages.fats}%` }}
                      title={`Grasas Saludables: ${combinedStats.percentages.fats}%`}
                    />
                  </div>

                  {/* Legend & Exact Values */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono">
                    <div className="flex items-center gap-1.5 text-stone-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                      <div>
                        <div className="font-bold">{combinedStats.percentages.protein}%</div>
                        <div className="text-[9.5px] text-stone-500">Prot ({combinedStats.protein}g)</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-stone-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                      <div>
                        <div className="font-bold">{combinedStats.percentages.carbs}%</div>
                        <div className="text-[9.5px] text-stone-500">Carb ({combinedStats.carbs}g)</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-stone-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                      <div>
                        <div className="font-bold">{combinedStats.percentages.fats}%</div>
                        <div className="text-[9.5px] text-stone-500">Grasas ({combinedStats.fats}g)</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resumen de Micronutrientes y Fibra */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-[#16110e] border border-[#2b211a]">
                    <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                      Fibra Dietética
                    </div>
                    <div className="text-base font-black text-stone-100 font-mono mt-0.5">
                      {combinedStats.fiber}g
                    </div>
                    <div className="text-[9.5px] text-stone-400 mt-0.5">
                      {combinedStats.fiber >= 10 ? '⭐ Muy alta en fibra' : 'Aporte moderado'}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#16110e] border border-[#2b211a]">
                    <div className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                      Índice Glucémico
                    </div>
                    <div className="text-base font-black text-stone-100 font-mono mt-0.5">
                      {combinedStats.glycemicIndex} IG
                    </div>
                    <div className="text-[9.5px] text-stone-400 mt-0.5">
                      {combinedStats.glycemicIndex <= 45 ? '🟢 Bajo impacto glucémico' : 'Impacto moderado'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
