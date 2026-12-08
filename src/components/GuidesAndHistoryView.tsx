import React, { useState } from 'react';
import {
  BookOpen,
  History,
  Wifi,
  Sparkles,
  Mountain,
  Dna,
  ShieldCheck,
  Zap,
  Calendar,
  Layers,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { NUTRITIONAL_GUIDES, NutritionGuideChapter } from '../data/nutritionalGuides';

export const GuidesAndHistoryView: React.FC = () => {
  const { state } = useNutritionGame();
  const [activeTab, setActiveTab] = useState<'guides' | 'history'>('guides');
  const [selectedGuide, setSelectedGuide] = useState<NutritionGuideChapter>(NUTRITIONAL_GUIDES[0]);

  // Compute aggregate history metrics
  const totalMeals = state.mealHistory.length;
  const avgAltitudeScore =
    totalMeals > 0
      ? Math.round(state.mealHistory.reduce((acc, m) => acc + m.altitudeEfficiencyScore, 0) / totalMeals)
      : 0;
  const avgIron =
    totalMeals > 0
      ? (state.mealHistory.reduce((acc, m) => acc + m.ironTotal, 0) / totalMeals).toFixed(1)
      : '0';
  const avgProtein =
    totalMeals > 0
      ? (state.mealHistory.reduce((acc, m) => acc + m.proteinTotal, 0) / totalMeals).toFixed(1)
      : '0';

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Subtabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'guides'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Guías Nutricionales Offline</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'history'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Historial de Comidas ({totalMeals})</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
          <span>Almacenado localmente en tu dispositivo</span>
        </div>
      </div>

      {/* TAB 1: OFFLINE NUTRITIONAL GUIDES */}
      {activeTab === 'guides' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Guide Index Menu */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider px-1">
              Capítulos de Genética Andina
            </h3>
            <div className="space-y-2">
              {NUTRITIONAL_GUIDES.map((guide) => {
                const isSelected = selectedGuide.id === guide.id;

                return (
                  <button
                    key={guide.id}
                    onClick={() => setSelectedGuide(guide)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-amber-600/15 border-amber-500 text-amber-100 shadow-md'
                        : 'bg-stone-900 border-stone-800 text-stone-300 hover:bg-stone-800/80 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-stone-400">
                      <span className="capitalize">{guide.category.replace(/_/g, ' ')}</span>
                      <span>{guide.estimatedReadMinutes} min de lectura</span>
                    </div>
                    <span className="text-xs font-bold text-stone-100 leading-snug">
                      {guide.title}
                    </span>
                    <span className="text-[11px] text-stone-400 line-clamp-2">
                      {guide.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guide Reading Pane */}
          <div className="lg:col-span-8">
            <article className="rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl space-y-6 text-stone-200">
              {/* Header */}
              <div className="space-y-2 border-b border-stone-800 pb-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <Dna className="w-4 h-4" />
                  <span className="uppercase tracking-wider">
                    {selectedGuide.category.replace(/_/g, ' ')}
                  </span>
                  <span>•</span>
                  <span>{selectedGuide.estimatedReadMinutes} min de lectura</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-serif leading-tight">
                  {selectedGuide.title}
                </h2>
                <p className="text-xs sm:text-sm text-stone-400">
                  {selectedGuide.subtitle}
                </p>
              </div>

              {/* Key Takeaways */}
              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                <span className="text-xs font-bold text-amber-300 block">
                  Puntos Clave del Capítulo:
                </span>
                <ul className="space-y-1.5 text-xs text-stone-300">
                  {selectedGuide.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Body Text */}
              <div className="text-xs sm:text-sm text-stone-300 leading-relaxed whitespace-pre-line space-y-4">
                {selectedGuide.contentMarkdown}
              </div>

              {/* Scientific Bibliography */}
              <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400 space-y-1.5">
                <span className="font-bold text-stone-300 block">Referencias Científicas:</span>
                <ul className="list-disc list-inside space-y-1 text-stone-500">
                  {selectedGuide.scientificReferences.map((ref, idx) => (
                    <li key={idx}>{ref}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      )}

      {/* TAB 2: MEAL HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          {/* Metric Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-center">
              <span className="text-stone-400 text-xs block">Platos Registrados</span>
              <span className="text-xl sm:text-2xl font-black text-stone-100 mt-1 block">
                {totalMeals}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-center">
              <span className="text-stone-400 text-xs block">Eficiencia en Altura Media</span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 mt-1 block">
                {avgAltitudeScore}%
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-center">
              <span className="text-stone-400 text-xs block">Hierro Promedio / Plato</span>
              <span className="text-xl sm:text-2xl font-black text-stone-100 mt-1 block">
                {avgIron} mg
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-center">
              <span className="text-stone-400 text-xs block">Proteína Vegetal Media</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-400 mt-1 block">
                {avgProtein} g
              </span>
            </div>
          </div>

          {/* Meals Timeline */}
          {state.mealHistory.length === 0 ? (
            <div className="rounded-3xl bg-stone-900 border border-stone-800 p-8 text-center text-stone-400 space-y-3">
              <History className="w-10 h-10 mx-auto text-stone-600" />
              <h4 className="text-sm font-bold text-stone-300">Aún no has cocinado ningún plato</h4>
              <p className="text-xs max-w-sm mx-auto">
                Visita la pestaña <strong>Cocina Interactiva</strong> para preparar tu primera receta tradicional y registrar su balance de nutrientes.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {state.mealHistory.map((meal) => {
                const dateFormatted = new Date(meal.timestamp).toLocaleDateString('es-BO', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={meal.id}
                    className="rounded-2xl bg-stone-900 border border-stone-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-stone-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {dateFormatted}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                          {meal.altitudeEfficiencyScore}% Eficiencia
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-stone-100 font-serif">
                        {meal.recipeTitle}
                      </h4>
                    </div>

                    {/* Nutrient Chips */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <div className="px-2.5 py-1 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-stone-400 text-[10px]">Calorías: </span>
                        <span className="font-bold text-stone-200">{meal.totalCalories} kcal</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-stone-400 text-[10px]">Proteína: </span>
                        <span className="font-bold text-amber-400">{meal.proteinTotal}g</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-stone-400 text-[10px]">Hierro: </span>
                        <span className="font-bold text-stone-200">{meal.ironTotal}mg</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-stone-400 text-[10px]">Vit C: </span>
                        <span className="font-bold text-emerald-400">{meal.vitaminCTotal}mg</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
