import React, { useState, useMemo } from 'react';
import {
  BookmarkCheck,
  Bookmark,
  Wifi,
  WifiOff,
  Search,
  Filter,
  Download,
  Trash2,
  CheckCircle2,
  Sparkles,
  Mountain,
  Dna,
  Heart,
  ShieldCheck,
  Zap,
  Activity,
  ChevronRight,
  Info,
  ExternalLink,
  BookOpen,
  LayoutGrid,
  List,
  Utensils,
  Share2,
  FileText,
  AlertTriangle,
  X,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { BOLIVIAN_SUPERFOODS, ANDEAN_HEALTH_GOALS } from '../data/andeanIngredients';
import { AndeanIngredient, AndeanHealthGoal } from '../types/nutrition';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineLibraryView: React.FC = () => {
  const {
    state,
    offlineSuperfoodIds,
    toggleOfflineSuperfood,
    isSuperfoodOffline,
    markAllSuperfoodsOffline,
    clearAllOfflineSuperfoods,
    allRecipes,
  } = useNutritionGame();

  const isActuallyOnline = useOnlineStatus();
  const [simulateOffline, setSimulateOffline] = useState(false);
  const effectiveOnline = isActuallyOnline && !simulateOffline;

  // Search, Filter & View Controls
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGoal, setSelectedGoal] = useState<string>('all');
  const [onlyOffline, setOnlyOffline] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const [selectedModalIngredient, setSelectedModalIngredient] = useState<AndeanIngredient | null>(null);
  const [exportCopied, setExportCopied] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    BOLIVIAN_SUPERFOODS.forEach((s) => set.add(s.category));
    return Array.from(set);
  }, []);

  // Filter and sort superfoods
  const filteredSuperfoods = useMemo(() => {
    return BOLIVIAN_SUPERFOODS.filter((superfood) => {
      // Search term
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = superfood.name.toLowerCase().includes(q);
        const matchesScientific = superfood.scientificName.toLowerCase().includes(q);
        const matchesNative = superfood.quechuaAymaraName?.toLowerCase().includes(q) ?? false;
        const matchesRegion = superfood.regionBolivia.toLowerCase().includes(q);
        const matchesMechanism = Object.values(superfood.goalAnalyses).some(
          (g) => g.headline.toLowerCase().includes(q) || g.scientificMechanism.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesScientific && !matchesNative && !matchesRegion && !matchesMechanism) {
          return false;
        }
      }

      // Offline filter
      if (onlyOffline && !isSuperfoodOffline(superfood.id)) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && superfood.category !== selectedCategory) {
        return false;
      }

      // Goal filter
      if (selectedGoal !== 'all') {
        const goalScore = superfood.goalAnalyses[selectedGoal as AndeanHealthGoal]?.score ?? 0;
        if (goalScore < 60) return false;
      }

      return true;
    });
  }, [searchQuery, onlyOffline, selectedCategory, selectedGoal, isSuperfoodOffline]);

  // Statistics
  const totalSuperfoods = BOLIVIAN_SUPERFOODS.length;
  const offlineCount = offlineSuperfoodIds.length;
  const offlinePercent = Math.round((offlineCount / totalSuperfoods) * 100);

  // Quick export generator
  const handleExportOfflineSummary = () => {
    const savedList = BOLIVIAN_SUPERFOODS.filter((s) => isSuperfoodOffline(s.id));
    const lines = [
      '====================================================',
      '🌱 GUÍA DE CAMPO OFFLINE - SUPERALIMENTOS DE BOLIVIA',
      'NutriAndina Bolivia • Biología de Altura & Genética',
      `Fecha de exportación: ${new Date().toLocaleDateString('es-BO')}`,
      `Total guardados offline: ${savedList.length} de ${totalSuperfoods}`,
      '====================================================\n',
    ];

    savedList.forEach((s, idx) => {
      lines.push(`${idx + 1}. ${s.name.toUpperCase()}`);
      lines.push(`   Nombre Científico: ${s.scientificName}`);
      if (s.quechuaAymaraName) lines.push(`   Nombre Ancestral: ${s.quechuaAymaraName}`);
      lines.push(`   Piso Ecológico: ${s.altitudeRange} (${s.regionBolivia})`);
      lines.push(
        `   Nutrición /100g: Prot: ${s.macros.protein}g | Fe: ${s.micros.ironMg}mg | Ca: ${s.micros.calciumMg}mg | Vit C: ${s.micros.vitaminCMg}mg | IG: ${s.glycemicIndex}`
      );
      lines.push(`   Almidón Resistente: ${s.resistantStarchIndex}/100`);
      lines.push(`   Mecanismo Celular: ${s.goalAnalyses.oxigenacion_altura.headline}`);
      lines.push(`   Uso Tradicional: ${s.culinaryTradition}`);
      lines.push('----------------------------------------------------');
    });

    const fullText = lines.join('\n');
    navigator.clipboard.writeText(fullText).then(() => {
      setExportCopied(true);
      setTimeout(() => setExportCopied(false), 3500);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner & Title */}
      <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/40 border border-amber-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
                <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
                Biblioteca Visual Offline
              </span>
              <div
                className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
                  effectiveOnline
                    ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/80 border border-rose-500/40 text-rose-300 animate-pulse'
                }`}
              >
                {effectiveOnline ? (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Conectado a la Red</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-rose-400" />
                    <span>Modo Sin Conexión (Offline)</span>
                  </>
                )}
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 tracking-tight">
              Fichas de Superalimentos para Campo y Altura
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Marca los superalimentos ancestrales que necesitas llevar contigo. Toda la información
              bioquímica, micro y macronutrientes, dosis diaria y técnicas culinarias se almacenan de forma local en tu navegador para consultarlas en cerros, salares o viajes sin señal celular.
            </p>
          </div>

          {/* Offline Storage Meter & Simulator Toggle */}
          <div className="bg-stone-950/80 border border-stone-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 min-w-[280px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                <BookmarkCheck className="w-4 h-4 text-amber-400" />
                Almacenamiento Local
              </span>
              <span className="text-xs font-mono font-bold text-amber-300">
                {offlineCount} / {totalSuperfoods} ({offlinePercent}%)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-stone-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${offlinePercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-stone-400">
              <span>{offlineCount === 20 ? '✅ 100% Autonomía' : 'Fichas descargadas'}</span>
              <button
                onClick={() => setSimulateOffline(!simulateOffline)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                  simulateOffline
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-stone-800 hover:bg-stone-700 border-stone-700 text-stone-300'
                }`}
                title="Simula desconexión para probar la navegación sin internet"
              >
                {simulateOffline ? 'Desactivar Simulación' : 'Simular Modo Offline'}
              </button>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-800/80">
              <button
                onClick={markAllSuperfoodsOffline}
                className="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-[11px] font-bold text-amber-300 transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Marcar Todos (20)</span>
              </button>
              <button
                onClick={handleExportOfflineSummary}
                className="px-2.5 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-[11px] font-bold text-stone-200 transition flex items-center justify-center gap-1 cursor-pointer"
                title="Copia la guía completa en formato texto para imprimir o llevar en notas"
              >
                <Download className="w-3.5 h-3.5 text-stone-400" />
                <span>{exportCopied ? '¡Copiado!' : 'Exportar Guía'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, origen, gen EPAS1, hierro o quechua/aymara..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Vista en Tarjetas Visuales"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden md:inline">Tarjetas</span>
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'compact'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Vista en Ficha Rápida / Lista"
            >
              <List className="w-4 h-4" />
              <span className="hidden md:inline">Lista Rápida</span>
            </button>
          </div>
        </div>

        {/* Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-stone-800/80 text-xs">
          {/* Only Offline Toggle */}
          <button
            onClick={() => setOnlyOffline(!onlyOffline)}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
              onlyOffline
                ? 'bg-amber-500 text-stone-950 font-extrabold shadow'
                : 'bg-stone-950 border border-stone-800 text-stone-300 hover:border-stone-700'
            }`}
          >
            <BookmarkCheck className={`w-3.5 h-3.5 ${onlyOffline ? 'text-stone-950' : 'text-amber-400'}`} />
            <span>Solo Guardados Offline ({offlineCount})</span>
          </button>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 text-xs focus:outline-none focus:border-amber-500 transition cursor-pointer"
          >
            <option value="all">Todas las Categorías</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Goal Filter */}
          <select
            value={selectedGoal}
            onChange={(e) => setSelectedGoal(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 text-xs focus:outline-none focus:border-amber-500 transition cursor-pointer"
          >
            <option value="all">Todas las Metas Andinas</option>
            {ANDEAN_HEALTH_GOALS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>

          {/* Reset Filters */}
          {(selectedCategory !== 'all' || selectedGoal !== 'all' || onlyOffline || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedGoal('all');
                setOnlyOffline(false);
                setSearchQuery('');
              }}
              className="text-[11px] text-amber-400 hover:text-amber-300 underline ml-auto cursor-pointer"
            >
              Restablecer filtros
            </button>
          )}
        </div>
      </div>

      {/* Content Display */}
      {filteredSuperfoods.length === 0 ? (
        <div className="text-center py-16 px-4 bg-stone-900/40 rounded-3xl border border-stone-800/80 space-y-3">
          <Bookmark className="w-12 h-12 text-stone-600 mx-auto" />
          <h3 className="text-base font-bold text-stone-200">No se encontraron superalimentos</h3>
          <p className="text-xs text-stone-400 max-w-sm mx-auto">
            {onlyOffline
              ? 'Aún no has marcado superalimentos para acceso offline con estos filtros. Haz clic en el botón de guardar en cualquier ficha.'
              : 'Prueba modificando tus términos de búsqueda o filtros de categoría.'}
          </p>
          {onlyOffline && (
            <button
              onClick={markAllSuperfoodsOffline}
              className="mt-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-xs font-bold text-white transition cursor-pointer"
            >
              Marcar todos los 20 superalimentos
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        /* Visual Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSuperfoods.map((food) => {
            const isOffline = isSuperfoodOffline(food.id);
            const goalEntries = Object.entries(food.goalAnalyses) as [
              AndeanHealthGoal,
              { score: number; headline: string; scientificMechanism: string }
            ][];
            const topScoringGoal = goalEntries.sort((a, b) => b[1].score - a[1].score)[0] || [
              'oxigenacion_altura',
              food.goalAnalyses.oxigenacion_altura,
            ];

            return (
              <div
                key={food.id}
                className={`group rounded-2xl bg-stone-900/90 border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg ${
                  isOffline
                    ? 'border-amber-500/40 hover:border-amber-500/80 shadow-amber-950/20'
                    : 'border-stone-800 hover:border-stone-700'
                }`}
              >
                {/* Card Header & Photo */}
                <div className="relative">
                  <div className="h-44 w-full bg-stone-950 overflow-hidden relative">
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to emoji placeholder if image cannot be loaded
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                  </div>

                  {/* Offline Bookmark Badge / Toggle (Top-right) */}
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOfflineSuperfood(food.id);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md transition-all flex items-center gap-1.5 shadow-lg cursor-pointer ${
                        isOffline
                          ? 'bg-emerald-500 text-stone-950 border border-emerald-400'
                          : 'bg-stone-900/90 hover:bg-stone-800 text-stone-300 border border-stone-700'
                      }`}
                      title={isOffline ? 'Guardado en tu memoria offline' : 'Hacer disponible sin conexión'}
                    >
                      {isOffline ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          <span>Guardado Offline</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5 text-stone-400" />
                          <span>Guardar Offline</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Altitude & Origin Tag (Top-left) */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-stone-950/80 border border-stone-700/80 text-amber-300 backdrop-blur-md flex items-center gap-1">
                      <Mountain className="w-3 h-3 text-amber-400" />
                      <span>{food.altitudeRange}</span>
                    </span>
                  </div>

                  {/* Title and Quechua Name over the gradient */}
                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-serif font-bold text-stone-100 leading-snug">
                        {food.name}
                      </h3>
                      <span className="text-xl shrink-0">{food.imageEmoji}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-amber-300/90 italic">
                      <span>{food.scientificName}</span>
                      {food.quechuaAymaraName && (
                        <>
                          <span>•</span>
                          <span className="text-stone-300 not-italic font-semibold">
                            {food.quechuaAymaraName}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Body - Key Offline Data */}
                <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  {/* High-altitude Mechanism Highlight */}
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                    <div className="flex items-center gap-1.5 font-bold text-amber-300 mb-1">
                      <Dna className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{topScoringGoal[1].headline}</span>
                    </div>
                    <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed">
                      {topScoringGoal[1].scientificMechanism}
                    </p>
                  </div>

                  {/* Micro & Macro Nutrition Grid */}
                  <div className="grid grid-cols-4 gap-1.5 text-center text-xs py-1 border-y border-stone-800">
                    <div className="bg-stone-950/60 p-1.5 rounded-lg border border-stone-800/60">
                      <span className="text-[10px] text-stone-400 block">Proteína</span>
                      <span className="font-bold text-amber-300">{food.macros.protein}g</span>
                    </div>
                    <div className="bg-stone-950/60 p-1.5 rounded-lg border border-stone-800/60">
                      <span className="text-[10px] text-stone-400 block">Hierro</span>
                      <span className="font-bold text-rose-300">{food.micros.ironMg}mg</span>
                    </div>
                    <div className="bg-stone-950/60 p-1.5 rounded-lg border border-stone-800/60">
                      <span className="text-[10px] text-stone-400 block">Vit C</span>
                      <span className="font-bold text-emerald-300">{food.micros.vitaminCMg}mg</span>
                    </div>
                    <div className="bg-stone-950/60 p-1.5 rounded-lg border border-stone-800/60">
                      <span className="text-[10px] text-stone-400 block">Almidón RS3</span>
                      <span className="font-bold text-cyan-300">{food.resistantStarchIndex}/100</span>
                    </div>
                  </div>

                  {/* Culinary Preparation Tip for Field / Kitchen */}
                  <div className="space-y-1 text-xs">
                    <span className="text-[11px] font-semibold text-stone-400 flex items-center gap-1">
                      <Utensils className="w-3 h-3 text-stone-500" />
                      Uso Culinario & Tradición:
                    </span>
                    <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed">
                      {food.culinaryTradition}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 flex items-center justify-between gap-2 border-t border-stone-800/80">
                    <button
                      onClick={() => setSelectedModalIngredient(food)}
                      className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-stone-200 transition flex items-center gap-1.5 cursor-pointer flex-1 justify-center"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ficha Completa</span>
                    </button>

                    <button
                      onClick={() => toggleOfflineSuperfood(food.id)}
                      className={`p-2 rounded-xl border transition cursor-pointer ${
                        isOffline
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-300 hover:bg-rose-500/20'
                          : 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
                      }`}
                      title={isOffline ? 'Eliminar de offline' : 'Guardar offline'}
                    >
                      {isOffline ? <Trash2 className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Compact List View for Fast Field Reference */
        <div className="bg-stone-900/80 border border-stone-800 rounded-2xl overflow-hidden divide-y divide-stone-800">
          {filteredSuperfoods.map((food) => {
            const isOffline = isSuperfoodOffline(food.id);
            return (
              <div
                key={food.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-800/40 transition"
              >
                <div className="flex items-start gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-stone-950 border border-stone-800 overflow-hidden shrink-0 flex items-center justify-center text-2xl">
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span>{food.imageEmoji}</span>
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-stone-100 text-sm">{food.name}</h4>
                      {food.quechuaAymaraName && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-stone-800 text-amber-300 font-medium">
                          {food.quechuaAymaraName}
                        </span>
                      )}
                      <span className="text-[11px] text-stone-400 font-mono">
                        ({food.altitudeRange})
                      </span>
                    </div>

                    <p className="text-xs text-stone-300 line-clamp-1">
                      {food.goalAnalyses.oxigenacion_altura.headline}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-400 pt-0.5">
                      <span>Prot: <strong className="text-stone-200">{food.macros.protein}g</strong></span>
                      <span>Hierro: <strong className="text-rose-300">{food.micros.ironMg}mg</strong></span>
                      <span>Calcio: <strong className="text-amber-300">{food.micros.calciumMg}mg</strong></span>
                      <span>Almidón RS3: <strong className="text-cyan-300">{food.resistantStarchIndex}/100</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => toggleOfflineSuperfood(food.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                      isOffline
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                        : 'bg-stone-800 border-stone-700 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {isOffline ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Guardado</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>Guardar</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedModalIngredient(food)}
                    className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-stone-200 transition cursor-pointer"
                  >
                    Detalles
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Offline Modal Sheet */}
      {selectedModalIngredient && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-stone-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-5 p-6 sm:p-8 relative text-stone-100">
            {/* Close Button */}
            <button
              onClick={() => setSelectedModalIngredient(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-stone-100 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-stone-950 border border-amber-500/30 overflow-hidden shrink-0 flex items-center justify-center text-3xl">
                <img
                  src={selectedModalIngredient.imageUrl}
                  alt={selectedModalIngredient.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span>{selectedModalIngredient.imageEmoji}</span>
              </div>

              <div className="space-y-1 flex-1 pr-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {selectedModalIngredient.category}
                  </span>
                  <span className="text-xs text-stone-400 font-mono">
                    {selectedModalIngredient.altitudeRange}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100">
                  {selectedModalIngredient.name}
                </h2>
                <p className="text-xs text-amber-300 italic">
                  {selectedModalIngredient.scientificName}
                  {selectedModalIngredient.quechuaAymaraName && ` • ${selectedModalIngredient.quechuaAymaraName}`}
                </p>
              </div>
            </div>

            {/* Offline Status Toggle in Modal */}
            <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookmarkCheck
                  className={`w-5 h-5 ${
                    isSuperfoodOffline(selectedModalIngredient.id)
                      ? 'text-emerald-400'
                      : 'text-stone-500'
                  }`}
                />
                <div className="text-xs">
                  <span className="font-bold text-stone-200 block">
                    {isSuperfoodOffline(selectedModalIngredient.id)
                      ? 'Disponible para Acceso Offline'
                      : 'No marcado para offline'}
                  </span>
                  <span className="text-[11px] text-stone-400">
                    {isSuperfoodOffline(selectedModalIngredient.id)
                      ? 'La ficha completa, recetas y dosis están guardadas en tu memoria local.'
                      : 'Marca este alimento para consultarlo en cerros o viajes sin internet.'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => toggleOfflineSuperfood(selectedModalIngredient.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                  isSuperfoodOffline(selectedModalIngredient.id)
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                    : 'bg-amber-500 text-stone-950 hover:bg-amber-400 font-extrabold'
                }`}
              >
                {isSuperfoodOffline(selectedModalIngredient.id) ? 'Quitar Offline' : 'Guardar Offline'}
              </button>
            </div>

            {/* Biological & Genetic Mechanism */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Dna className="w-4 h-4 text-amber-400" />
                Mecanismo Bioquímico & Genética de Altura
              </h3>
              <div className="space-y-2.5">
                {(
                  Object.entries(selectedModalIngredient.goalAnalyses) as [
                    AndeanHealthGoal,
                    { score: number; headline: string; scientificMechanism: string }
                  ][]
                ).map(([goalKey, analysis]) => {
                  const goalDef = ANDEAN_HEALTH_GOALS.find((g) => g.id === goalKey);
                  return (
                    <div
                      key={goalKey}
                      className="p-3.5 rounded-xl bg-stone-950/80 border border-stone-800 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-stone-200">{goalDef?.title}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                          Puntuación: {analysis.score}%
                        </span>
                      </div>
                      <p className="font-semibold text-amber-300 text-[11px]">
                        {analysis.headline}
                      </p>
                      <p className="text-stone-300 text-[11px] leading-relaxed">
                        {analysis.scientificMechanism}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Macronutrients & Micronutrients */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Composición Nutricional por 100g
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-[10px] text-stone-400 block">Proteína Vegetal</span>
                  <span className="font-bold text-stone-100 text-sm">
                    {selectedModalIngredient.macros.protein}g
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-[10px] text-stone-400 block">Hierro Biodisponible</span>
                  <span className="font-bold text-stone-100 text-sm">
                    {selectedModalIngredient.micros.ironMg}mg
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-[10px] text-stone-400 block">Calcio Asimilable</span>
                  <span className="font-bold text-stone-100 text-sm">
                    {selectedModalIngredient.micros.calciumMg}mg
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-[10px] text-stone-400 block">Vitamina C</span>
                  <span className="font-bold text-stone-100 text-sm">
                    {selectedModalIngredient.micros.vitaminCMg}mg
                  </span>
                </div>
              </div>
            </div>

            {/* Culinary Traditions & Field Preparation */}
            <div className="space-y-2 text-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-rose-400" />
                Tradición Culinaria & Preparación en Campo
              </h3>
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-2 text-stone-300 leading-relaxed">
                <p>{selectedModalIngredient.culinaryTradition}</p>
                <div className="pt-2 border-t border-stone-800/80 flex items-center gap-2 text-[11px] text-amber-300">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Origen botánico y recolección tradicional: {selectedModalIngredient.regionBolivia} ({selectedModalIngredient.altitudeRange}).
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedModalIngredient(null)}
                className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-stone-200 transition cursor-pointer"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
