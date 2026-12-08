/**
 * NutriAndina Bolivia - Progressive Disclosure Nutritional Profile
 * 
 * Russian-Doll Progressive Disclosure Pattern:
 * Level 1: Uso Práctico (Colegio - Always Visible)
 *   - Highly scannable, everyday colloquial language, tangible benefits.
 *   - Simple icon metrics: Energía, Defensas, Digestión.
 *   - Button/chevron: "[+] Ver Perfil Nutricional Detallado"
 * 
 * Level 2: Nutrición Funcional (Universitario - Expandable from Level 1)
 *   - Full macronutrients breakdown, key micronutrients (Iron, Vit C, Ca, Mg, Zn, K).
 *   - Functional food synergies & metabolic indices (GI, RS3).
 *   - Button/chevron: "[+] Ver Bioquímica y Evidencia Científica"
 * 
 * Level 3: Rigor Científico (Especializado - Expandable from Level 2)
 *   - Absorption kinetics, transport pathways, stoichiometry & molar ratios (e.g. Vit C : Fe).
 *   - Evidentiary Transparency with mandatory [Supported], [Inference], [Speculative] badges.
 *   - "Aviso de Orientación Nutricional" (non-diagnostic medical disclaimer).
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  ShieldCheck,
  HeartPulse,
  Activity,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Scale,
  Sparkles,
  Info,
  AlertTriangle,
  Layers,
  ArrowRight,
  GraduationCap,
  ExternalLink,
  BookOpen,
  Copy,
  Check,
  Clock,
  Dna,
  ShieldAlert,
} from 'lucide-react';
import { AndeanIngredient, AcademicSource } from '../types/nutrition';
import { EvidentiaryTier } from '../types/aiNutrition';
import { getAdvancedScientificProfile } from '../data/superfoodScientificProfiles';
import { SUPERFOOD_ACADEMIC_DATA } from '../data/superfoodAcademicSources';
import { haptics } from '../utils/haptics';

interface ProgressiveNutritionalDisclosureProps {
  ingredient: AndeanIngredient;
  onOpenAcademicSources?: () => void;
}

export const ProgressiveNutritionalDisclosure: React.FC<ProgressiveNutritionalDisclosureProps> = ({
  ingredient,
  onOpenAcademicSources,
}) => {
  // Expansion states:
  // isLevel2Open: reveals Functional Nutrition (Macros, Micros, Food Synergies, GI/RS3)
  // isLevel3Open: reveals Scientific Rigor (Kinetics, Stoichiometry, Evidentiary Tiers, Disclaimer)
  const [isLevel2Open, setIsLevel2Open] = useState<boolean>(false);
  const [isLevel3Open, setIsLevel3Open] = useState<boolean>(false);
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);

  // Retrieve advanced scientific data (kinetics, stoichiometry, evidentiary points)
  const scientificProfile = getAdvancedScientificProfile(
    ingredient.id,
    ingredient.name,
    ingredient.macros,
    ingredient.micros
  );

  // Academic sources from index
  const academicEntry = SUPERFOOD_ACADEMIC_DATA[ingredient.id];
  const academicSources: AcademicSource[] =
    academicEntry?.academicSources || ingredient.academicSources || [];

  const handleCopyCitation = (source: AcademicSource) => {
    const citationText = `${source.authors} (${source.year}). ${source.title}. ${source.journal}. ${source.doiOrUrl}`;
    navigator.clipboard.writeText(citationText);
    haptics.trigger('success');
    setCopiedDoi(source.doiOrUrl);
    setTimeout(() => {
      setCopiedDoi(null);
    }, 2500);
  };

  // Metric calculation for Level 1 simple scores
  // Energía: based on calories & protein
  const energiaScore = Math.min(100, Math.round((ingredient.macros.calories / 380) * 50 + (ingredient.macros.protein / 20) * 50));
  // Defensas: based on Vitamin C, Zinc & Antioxidants
  const defensasScore = Math.min(
    100,
    Math.round(
      (ingredient.micros.vitaminCMg / 60) * 45 +
      (ingredient.micros.zincMg / 3) * 35 +
      (ingredient.micros.ironMg / 6) * 20
    )
  );
  // Digestión: based on Fiber & RS3
  const digestionScore = Math.min(
    100,
    Math.round((ingredient.macros.fiber / 12) * 50 + (ingredient.resistantStarchIndex / 70) * 50)
  );

  return (
    <div
      id="progressive-nutritional-disclosure"
      className="w-full rounded-2xl bg-stone-950/70 border border-stone-800/90 shadow-lg overflow-hidden transition-all duration-300"
    >
      {/* ========================================================================= */}
      {/* NIVEL 1: USO PRÁCTICO (Siempre Visible - "Colegio")                       */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Header Pill & Level Indicator */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Nivel 1: Uso Práctico
            </span>
            <span className="text-[11px] text-stone-400 hidden sm:inline">
              Guía cotidiana para tu energía
            </span>
          </div>

          <span className="text-[10px] font-mono text-stone-400 bg-stone-900 px-2 py-0.5 rounded-md border border-stone-800">
            {isLevel3Open ? 'Nivel 3/3 Activo' : isLevel2Open ? 'Nivel 2/3 Activo' : 'Nivel 1/3 Base'}
          </span>
        </div>

        {/* Tangible Colloquial Benefits */}
        <div className="space-y-1.5">
          <h4 className="text-sm sm:text-base font-bold text-stone-100 flex items-center gap-2">
            <span>¿Cómo te ayuda en tu día a día?</span>
          </h4>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            {ingredient.description}
          </p>
        </div>

        {/* Simple 3 Metric Cards: Energía, Defensas, Digestión */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {/* Energía */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-[#17120e] border border-amber-500/30 flex flex-col items-center text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-amber-300">Energía</span>
            <span className="text-xs font-black text-stone-100 font-mono">{energiaScore}%</span>
            <span className="text-[9.5px] text-stone-400 leading-tight">
              {ingredient.macros.calories} kcal / 100g
            </span>
          </div>

          {/* Defensas */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-[#17120e] border border-rose-500/30 flex flex-col items-center text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-rose-300">Defensas</span>
            <span className="text-xs font-black text-stone-100 font-mono">{defensasScore}%</span>
            <span className="text-[9.5px] text-stone-400 leading-tight">
              Vit C & Zinc
            </span>
          </div>

          {/* Digestión */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-[#17120e] border border-emerald-500/30 flex flex-col items-center text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <HeartPulse className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-emerald-300">Digestión</span>
            <span className="text-xs font-black text-stone-100 font-mono">{digestionScore}%</span>
            <span className="text-[9.5px] text-stone-400 leading-tight">
              {ingredient.macros.fiber}g Fibra
            </span>
          </div>
        </div>

        {/* Quick Culinary Usage Tip */}
        {ingredient.culinaryTradition && (
          <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-800/30 text-xs text-amber-200/90 flex items-start gap-2">
            <span className="text-sm">🥣</span>
            <div className="leading-snug">
              <strong className="text-amber-300">Tradición en mesa: </strong>
              <span>{ingredient.culinaryTradition}</span>
            </div>
          </div>
        )}

        {/* BUTTON / CHEVRON: [+] Ver Perfil Nutricional Detallado */}
        <div className="pt-2">
          <button
            type="button"
            id="toggle-level-2-button"
            onClick={() => {
              haptics.trigger('selection');
              const nextState = !isLevel2Open;
              setIsLevel2Open(nextState);
              if (!nextState) {
                // Collapse level 3 if level 2 is closed
                setIsLevel3Open(false);
              }
            }}
            aria-expanded={isLevel2Open}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all duration-200 cursor-pointer shadow-sm border ${
              isLevel2Open
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40'
                : 'bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-300 hover:text-emerald-200 border-emerald-500/40 hover:border-emerald-400'
            }`}
          >
            <span className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>
                {isLevel2Open
                  ? '[-] Ocultar Perfil Nutricional Detallado'
                  : '[+] Ver Perfil Nutricional Detallado (Nivel 2)'}
              </span>
            </span>

            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400/90">
              <span className="hidden sm:inline">
                {isLevel2Open ? 'Plegar' : 'Desplegar'}
              </span>
              {isLevel2Open ? (
                <ChevronUp className="w-4 h-4 text-emerald-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-emerald-400" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* NIVEL 2: NUTRICIÓN FUNCIONAL (Expandible desde Nivel 1 - "Universitario") */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isLevel2Open && (
          <motion.div
            id="nutritional-disclosure-level-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-emerald-500/30 bg-[#120f0d]/95"
          >
            <div className="p-4 sm:p-5 space-y-4">
              {/* Level 2 Sub-Header */}
              <div className="flex items-center justify-between gap-2 border-b border-stone-800/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <Activity className="w-3 h-3 text-emerald-400" />
                    Nivel 2: Nutrición Funcional
                  </span>
                  <span className="text-[11px] text-stone-400">
                    Tablas de macronutrientes, micronutrientes y sinergias
                  </span>
                </div>
              </div>

              {/* 1. Macronutrient Clean Grid (por 100g) */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Desglose de Macronutrientes</span>
                  <span className="text-[10.5px] font-normal text-stone-400">Por 100g de porción limpia</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col items-center justify-center">
                    <span className="text-stone-400 text-[10px]">Calorías</span>
                    <span className="text-base font-black text-stone-100 font-mono">{ingredient.macros.calories}</span>
                    <span className="text-[10px] text-stone-400">kcal</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-800/40 flex flex-col items-center justify-center">
                    <span className="text-amber-400/90 text-[10px]">Proteína</span>
                    <span className="text-base font-black text-amber-300 font-mono">{ingredient.macros.protein}g</span>
                    <span className="text-[10px] text-amber-400/90">Aminoácidos</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col items-center justify-center">
                    <span className="text-stone-400 text-[10px]">Carbohidratos</span>
                    <span className="text-base font-black text-stone-100 font-mono">{ingredient.macros.carbohydrates}g</span>
                    <span className="text-[10px] text-stone-400">Complejos</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-800/40 flex flex-col items-center justify-center">
                    <span className="text-emerald-400/90 text-[10px]">Fibra Dietética</span>
                    <span className="text-base font-black text-emerald-300 font-mono">{ingredient.macros.fiber}g</span>
                    <span className="text-[10px] text-emerald-400/90">Prebiótica</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col items-center justify-center col-span-2 sm:col-span-1">
                    <span className="text-stone-400 text-[10px]">Grasas Totales</span>
                    <span className="text-base font-black text-stone-100 font-mono">{ingredient.macros.fats}g</span>
                    <span className="text-[10px] text-stone-400">Lípidos bioactivos</span>
                  </div>
                </div>
              </div>

              {/* 2. Key Micronutrients Grid (mg de Hierro, Vitamina C, etc.) */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-300 uppercase tracking-wider block">
                  Micronutrientes Clave Biodisponibles
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Hierro (Fe):</span>
                    <strong className="text-amber-300 font-mono text-sm">{ingredient.micros.ironMg} mg</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Vitamina C:</span>
                    <strong className="text-rose-300 font-mono text-sm">{ingredient.micros.vitaminCMg} mg</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Calcio (Ca):</span>
                    <strong className="text-stone-100 font-mono text-sm">{ingredient.micros.calciumMg} mg</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Magnesio (Mg):</span>
                    <strong className="text-sky-300 font-mono text-sm">{ingredient.micros.magnesiumMg} mg</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Zinc (Zn):</span>
                    <strong className="text-stone-100 font-mono text-sm">{ingredient.micros.zincMg} mg</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex justify-between items-center">
                    <span className="text-stone-400">Potasio (K):</span>
                    <strong className="text-stone-100 font-mono text-sm">{ingredient.micros.potassiumMg} mg</strong>
                  </div>
                </div>
              </div>

              {/* 3. Food Synergies & Metabolic Indices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Metabolic Indices: IG & RS3 */}
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                    Índices Metabólicos
                  </span>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-stone-400">Índice Glucémico (IG):</span>
                      <span className="text-emerald-400 font-mono font-black">
                        {ingredient.glycemicIndex} ({ingredient.glycemicIndex < 55 ? 'Bajo' : 'Medio'})
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-stone-400">Almidón Resistente (RS3):</span>
                      <span className="text-sky-400 font-mono font-black">
                        {ingredient.resistantStarchIndex}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Functional Synergy Highlight */}
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    Sinergia Alimentaria Recomendada
                  </span>
                  {scientificProfile.functionalSynergies.length > 0 ? (
                    <div className="text-xs space-y-1">
                      <div className="font-semibold text-stone-200">
                        {scientificProfile.functionalSynergies[0].partnerIngredient}
                      </div>
                      <p className="text-[11px] text-stone-400 leading-snug">
                        {scientificProfile.functionalSynergies[0].biochemicalEffect}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-stone-400">
                      Combina con fuentes andinas de vitamina C para multiplicar absorción férrica.
                    </p>
                  )}
                </div>
              </div>

              {/* BUTTON / CHEVRON: [+] Ver Bioquímica y Evidencia Científica (Nivel 3) */}
              <div className="pt-2">
                <button
                  type="button"
                  id="toggle-level-3-button"
                  onClick={() => {
                    haptics.trigger('selection');
                    setIsLevel3Open(!isLevel3Open);
                  }}
                  aria-expanded={isLevel3Open}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all duration-200 cursor-pointer shadow-sm border ${
                    isLevel3Open
                      ? 'bg-sky-950/50 text-sky-300 border-sky-500/40'
                      : 'bg-sky-600/15 hover:bg-sky-600/25 text-sky-300 hover:text-sky-200 border-sky-500/40 hover:border-sky-400'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-sky-400" />
                    <span>
                      {isLevel3Open
                        ? '[-] Ocultar Bioquímica y Evidencia Científica'
                        : '[+] Ver Bioquímica y Evidencia Científica (Nivel 3)'}
                    </span>
                  </span>

                  <span className="flex items-center gap-1 text-xs font-semibold text-sky-400/90">
                    <span className="hidden sm:inline">
                      {isLevel3Open ? 'Plegar' : 'Desplegar'}
                    </span>
                    {isLevel3Open ? (
                      <ChevronUp className="w-4 h-4 text-sky-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-sky-400" />
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* NIVEL 3: RIGOR CIENTÍFICO (Expandible desde Nivel 2 - "Especializado")    */}
            {/* ========================================================================= */}
            <AnimatePresence>
              {isLevel3Open && (
                <motion.div
                  id="nutritional-disclosure-level-3"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-sky-500/30 bg-[#0c0908]"
                >
                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Level 3 Sub-Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-stone-800/80 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-500/30">
                          <FlaskConical className="w-3 h-3 text-sky-400" />
                          Nivel 3: Rigor Científico Especializado
                        </span>
                        <span className="text-[11px] text-stone-400 hidden sm:inline">
                          Cinética, estequiometría y transparencia probatoria
                        </span>
                      </div>
                    </div>

                    {/* 1. Cinética de Absorción */}
                    <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                      <span className="text-xs font-bold text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-sky-400" />
                        Cinética de Absorción Intestinal
                      </span>
                      <div className="space-y-2 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div className="p-2 rounded-lg bg-[#14100e] border border-stone-800">
                            <span className="text-[10px] text-stone-400 block">Tasa de Vaciado / Absorción:</span>
                            <strong className="text-stone-100 font-semibold">{scientificProfile.kinetics.rate}</strong>
                          </div>
                          <div className="p-2 rounded-lg bg-[#14100e] border border-stone-800">
                            <span className="text-[10px] text-stone-400 block">Biodisponibilidad Estimada:</span>
                            <strong className="text-emerald-400 font-mono font-semibold">{scientificProfile.kinetics.bioavailabilityPercentage}</strong>
                          </div>
                          <div className="p-2 rounded-lg bg-[#14100e] border border-stone-800">
                            <span className="text-[10px] text-stone-400 block">Factor Limitante:</span>
                            <span className="text-stone-300 text-[11px] truncate block" title={scientificProfile.kinetics.rateLimitingFactor}>
                              {scientificProfile.kinetics.rateLimitingFactor}
                            </span>
                          </div>
                        </div>

                        <div className="p-2.5 rounded-lg bg-[#14100e] border border-stone-800">
                          <span className="text-[10px] text-stone-400 block mb-1">Vía Mecanística Principal:</span>
                          <p className="text-stone-300 text-[11px] leading-relaxed">
                            {scientificProfile.kinetics.pathway}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                          <span className="text-[10px] text-stone-400">Proteínas Transportadoras:</span>
                          {scientificProfile.kinetics.transporterProteins.map((trans, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded-md bg-stone-900 border border-stone-700/80 text-sky-300 font-mono text-[10px]"
                            >
                              {trans}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 2. Estequiometría y Razones Molares */}
                    <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Scale className="w-3.5 h-3.5 text-amber-400" />
                        Estequiometría y Razones Molares
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg bg-[#14100e] border border-stone-800 space-y-1">
                          <span className="text-[10px] text-stone-400 block">Razón Molar Vitamina C : Hierro</span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-black font-mono text-amber-300">
                              {scientificProfile.stoichiometry.molarRatioVitCIron || 1.8} : 1
                            </span>
                            <span className="text-[10px] text-stone-400">
                              {(scientificProfile.stoichiometry.molarRatioVitCIron || 1.8) >= 2.0
                                ? 'Óptima (Vence fitatos)'
                                : 'Favorable con sinergia'}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-stone-400 leading-snug">
                            {scientificProfile.stoichiometry.molarRatioDescription}
                          </p>
                        </div>

                        <div className="p-2.5 rounded-lg bg-[#14100e] border border-stone-800 space-y-1">
                          <span className="text-[10px] text-stone-400 block">Química de Quelación</span>
                          <p className="text-[11px] text-stone-300 leading-snug">
                            {scientificProfile.stoichiometry.chelationChemistry}
                          </p>
                          <span className="text-[10px] text-stone-400 block pt-1">
                            {scientificProfile.stoichiometry.optimalStoichiometricRatio}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3. Evidentiary Transparency (Con [Supported], [Inference], [Speculative]) */}
                    <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-rose-400" />
                          Evidentiary Transparency (Jerarquía Probatoria)
                        </span>
                        <span className="text-[10px] text-stone-400">
                          Estándar Científico NutriAndina
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {scientificProfile.evidentiaryTransparency.map((point, pIdx) => {
                          const isSupported = point.tier === 'Supported';
                          const isInference = point.tier === 'Inference';

                          return (
                            <div
                              key={pIdx}
                              className="p-3 rounded-xl bg-[#14100e] border border-stone-800 space-y-1.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  {isSupported ? (
                                    <span className="px-2 py-0.5 rounded-md bg-emerald-950 border border-emerald-500/50 text-emerald-300 font-bold text-[10px] shrink-0">
                                      [Supported]
                                    </span>
                                  ) : isInference ? (
                                    <span className="px-2 py-0.5 rounded-md bg-amber-950 border border-amber-500/50 text-amber-300 font-bold text-[10px] shrink-0">
                                      [Inference]
                                    </span>
                                  ) : (
                                    <span className="px-2 py-0.5 rounded-md bg-purple-950 border border-purple-500/50 text-purple-300 font-bold text-[10px] shrink-0">
                                      [Speculative]
                                    </span>
                                  )}
                                  <h5 className="text-xs font-bold text-stone-100">
                                    {point.claim}
                                  </h5>
                                </div>
                                <span className="text-[10px] font-mono text-stone-400 shrink-0">
                                  {point.confidenceScore}% conf.
                                </span>
                              </div>

                              <p className="text-[11px] text-stone-300 leading-relaxed pl-1">
                                {point.detail}
                              </p>

                              <div className="text-[10px] text-stone-400 italic pl-1 flex items-center gap-1">
                                <span>Ref:</span>
                                <span>{point.referenceHint}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 4. Academic Sources Quick Citations (Peer-Reviewed) */}
                    {academicSources.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
                            Publicaciones Científicas Indexadas ({academicSources.length})
                          </span>
                          {onOpenAcademicSources && (
                            <button
                              type="button"
                              onClick={onOpenAcademicSources}
                              className="text-[11px] text-amber-300 hover:text-amber-200 underline flex items-center gap-1 cursor-pointer"
                            >
                              <span>Ver todas las fuentes</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        <div className="space-y-2">
                          {academicSources.slice(0, 2).map((source, sIdx) => {
                            const isCopied = copiedDoi === source.doiOrUrl;
                            return (
                              <div
                                key={sIdx}
                                className="p-2.5 rounded-xl bg-[#14100e] border border-stone-800 space-y-1.5"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <h6 className="text-[11.5px] font-bold text-stone-200 leading-snug">
                                    {source.title}
                                  </h6>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyCitation(source)}
                                    className="text-[10px] text-stone-400 hover:text-amber-300 transition flex items-center gap-1 shrink-0 cursor-pointer"
                                    title="Copiar referencia"
                                  >
                                    {isCopied ? (
                                      <>
                                        <Check className="w-3 h-3 text-emerald-400" />
                                        <span className="text-emerald-400 font-bold">Copiado</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        <span>Cita</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                                <div className="text-[10px] text-stone-400 italic">
                                  {source.authors} ({source.year}) — {source.journal}
                                </div>
                                <div className="pt-0.5">
                                  <a
                                    href={source.doiOrUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[10.5px] text-amber-400 hover:text-amber-300 underline font-mono"
                                  >
                                    <span>Acceder vía DOI / PubMed</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* 5. AVISO DE ORIENTACIÓN NUTRICIONAL (Disclaimer médico no diagnóstico) */}
                    <div
                      id="nutritional-medical-disclaimer-banner"
                      className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200/90 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        <strong className="text-amber-300 font-bold tracking-wide">
                          Aviso de Orientación Nutricional
                        </strong>
                      </div>
                      <p className="text-[11px] text-stone-300 leading-relaxed">
                        Esta herramienta tiene carácter estrictamente educativo y de modelado nutricional basado en evidencia.
                        No constituye diagnóstico médico, prescripción clínica ni sustituto de tratamiento farmacológico para
                        hipoxia severa, eritrocitosis patológica, mal agudo de montaña o condiciones crónicas preexistentes.
                        Consulte con un profesional de la salud antes de modificar su régimen dietético.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
