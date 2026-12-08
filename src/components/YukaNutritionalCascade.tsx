import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Zap,
  Heart,
  Droplet,
  Activity,
  Flame,
  Leaf,
  Plus,
  Minus,
  ChefHat,
  Unlock,
  Video,
  ExternalLink,
} from 'lucide-react';
import { SuperfoodNutritionalProfile, TrafficLightItem } from '../data/superfoodNutritionalProfiles';
import { AndeanIngredient } from '../types/nutrition';

interface YukaNutritionalCascadeProps {
  profile: SuperfoodNutritionalProfile;
  ingredient?: AndeanIngredient | null;
  isUnlocked: boolean;
  pantryStockGrams?: number;
  onAddStock?: (grams: number) => void;
  onDecreaseStock?: (grams: number) => void;
  onChallengeGuardian?: () => void;
  onUnlockWithVideo?: () => void;
  onNavigateToKitchen?: (ingredientId: string) => void;
  onOpenCodex?: () => void;
  customHeaderExtra?: React.ReactNode;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  protein: <Zap className="w-4 h-4 text-emerald-400" />,
  fiber: <Leaf className="w-4 h-4 text-emerald-400" />,
  glycemic: <Activity className="w-4 h-4 text-emerald-400" />,
  fats: <Heart className="w-4 h-4 text-emerald-400" />,
  antinutrients: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
  micronutrients: <Sparkles className="w-4 h-4 text-emerald-400" />,
};

export const YukaNutritionalCascade: React.FC<YukaNutritionalCascadeProps> = ({
  profile,
  ingredient,
  isUnlocked,
  pantryStockGrams = 0,
  onAddStock,
  onDecreaseStock,
  onChallengeGuardian,
  onUnlockWithVideo,
  onNavigateToKitchen,
  onOpenCodex,
  customHeaderExtra,
}) => {
  // Track which item in Block 2 is expanded for progressive disclosure
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const imageUrl = ingredient?.imageUrl;
  const imageEmoji = ingredient?.imageEmoji || '🌿';

  return (
    <div className="w-full space-y-5 text-stone-200">
      {/* =========================================================================
          BLOQUE 1: CABECERA LIMPIA (HEADER ESTILO YUKA)
          - Fotografía / ícono nítido
          - Nombre común & Piso Ecológico
          - Badge de Puntuación: Círculo grande con Score (>80 = Excepcional)
          - Sello de Integridad NOVA 1
      ========================================================================= */}
      <section className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-4 sm:p-5 shadow-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 relative z-10">
          {/* Left: Product Image & Info */}
          <div className="flex items-center gap-3.5 w-full sm:w-auto">
            {/* Image Showcase Container */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-stone-200/40 p-2 shadow-md flex items-center justify-center shrink-0 relative group">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={profile.commonName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="text-4xl">{imageEmoji}</span>
              )}
              <span className="absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 rounded-md bg-stone-900/95 border border-stone-700 text-[9px] font-mono text-stone-300 shadow">
                {profile.altitudeDisplay}
              </span>
            </div>

            {/* Titles & Floor */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold tracking-wide flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>{profile.novaSealShort}</span>
                </span>
                {ingredient?.isEndemicBolivia && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/30 text-amber-300 text-[10px] font-semibold">
                    🇧🇴 Endémico
                  </span>
                )}
              </div>

              <h2 className="text-lg sm:text-xl font-black text-stone-100 font-serif tracking-tight mt-1 truncate">
                {profile.commonName}
              </h2>

              <p className="text-xs text-stone-400 flex items-center gap-1 mt-0.5">
                <span className="text-amber-400 font-medium">📍 {profile.ecologicalFloor}</span>
              </p>

              <p className="text-[11px] text-stone-400 italic font-mono mt-0.5 truncate">
                {profile.scientificName} {profile.nativeName ? `• ${profile.nativeName}` : ''}
              </p>
            </div>
          </div>

          {/* Right: Big Score Circle (Yuka Style) */}
          <div className="flex flex-row sm:flex-col items-center justify-center gap-2 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800/80">
            <div className="relative flex items-center justify-center">
              {/* Outer score badge circle */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#1b261d] via-[#151f17] to-[#0e1610] border-2 border-emerald-500/60 shadow-lg shadow-emerald-950/50 flex flex-col items-center justify-center relative ring-4 ring-emerald-500/10">
                <span className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono tracking-tighter leading-none">
                  {profile.globalAncestralScore}
                </span>
                <span className="text-[10px] font-bold text-emerald-400/80 font-mono tracking-tight leading-none mt-0.5">
                  / 100
                </span>
              </div>
            </div>

            <div className="text-left sm:text-center">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-black uppercase tracking-wider block">
                {profile.scoreLabel}
              </span>
              <span className="text-[9.5px] text-stone-400 block mt-0.5 font-medium">
                Puntuación Ancestral
              </span>
            </div>
          </div>
        </div>

        {/* NOVA Integrity Seal Banner */}
        <div className="mt-3.5 pt-3 border-t border-stone-800/70 flex items-center justify-between text-xs text-stone-300 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-emerald-300/90 text-[11.5px]">
              {profile.novaSeal}
            </span>
          </div>
          <span className="text-[10.5px] text-stone-400 italic">
            Evaluación estandarizada NRF 9.3 • Base por 100g
          </span>
        </div>

        {customHeaderExtra}
      </section>

      {/* =========================================================================
          BLOQUE 2: CASCADA DE FORTALEZAS ("POSITIVOS / FITOQUÍMICOS ACTIVOS")
          - Lista vertical compacta
          - Ícono a la izquierda, nutriente, métrica y punto verde de semáforo
          - Tap para desplegar mecanismo biológico (acordeón interactivo)
      ========================================================================= */}
      <section className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-4 sm:p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-sm font-black text-stone-200 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Cascada de Fortalezas & Fitoquímicos Activos</span>
          </h3>
          <span className="text-[10px] text-stone-400 italic">
            Toca cada ítem para ver el mecanismo biológico
          </span>
        </div>

        <div className="space-y-2 pt-1">
          {profile.positives.map((item: TrafficLightItem) => {
            const isExpanded = expandedItemId === item.id;
            const categoryIcon = CATEGORY_ICONS[item.category] || <Sparkles className="w-4 h-4 text-emerald-400" />;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-stone-800/90 bg-[#191512] hover:bg-[#201b17] transition-all overflow-hidden"
              >
                {/* Clickable compact row */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {/* Icon container */}
                    <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/20 shrink-0 group-hover:border-emerald-500/40 transition">
                      {categoryIcon}
                    </div>

                    {/* Nutrient name & impact */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-[13px] font-bold text-stone-100 group-hover:text-emerald-300 transition-colors">
                          {item.nutrientName}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-500/30">
                          {item.metricValue}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 truncate mt-0.5">
                        {item.impactLabel}
                      </p>
                    </div>
                  </div>

                  {/* Right side: Traffic Light Dot + Chevron */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
                      title="Nivel Nutricional Óptimo (Semáforo Verde)"
                    />
                    <ChevronDown
                      className={`w-4 h-4 text-stone-400 group-hover:text-stone-200 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-emerald-400' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Progressive Disclosure: Biological Mechanism Card */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 pb-3 pt-1 border-t border-stone-800/80 bg-[#120f0d]">
                        <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs text-stone-300 leading-relaxed space-y-1">
                          <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-[11px] uppercase tracking-wide">
                            <Activity className="w-3.5 h-3.5" />
                            <span>Mecanismo Biológico Celular:</span>
                          </div>
                          <p className="text-[11.5px] text-stone-300 leading-normal">
                            {item.biologicalMechanism}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          BLOQUE 3: SINERGIA CULINARIA ANCESTRAL (1 SOLO RECUADRO)
          - Recomendación práctica para maximizar biodisponibilidad
      ========================================================================= */}
      <section className="rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#1c1612] to-emerald-950/40 border border-amber-500/30 p-4 sm:p-5 shadow-xl relative overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-lg shrink-0 shadow-inner">
            {profile.ancestralSynergy.pairEmoji}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
                {profile.ancestralSynergy.headline}
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold">
                BIODISPONIBILIDAD MÁXIMA
              </span>
            </div>
            <p className="text-xs sm:text-[12.5px] text-stone-200 leading-relaxed">
              {profile.ancestralSynergy.recommendation}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOQUE 4: BOTÓN DE ACCIÓN PRINCIPAL (CTA)
          - Si está bloqueado: Desafiar al Guardián (+150 XP) / Sabiduría del Amauta (Video)
          - Si está desbloqueado: Ración en Alacena (+50g / -50g) y Enlace a Cocina
      ========================================================================= */}
      <section className="rounded-2xl bg-[#14110f] border border-[#2b231d] p-4 sm:p-5 shadow-xl space-y-3">
        {!isUnlocked ? (
          <div className="space-y-2.5">
            <div className="text-center pb-1">
              <span className="text-xs text-amber-400 font-semibold block">
                🔒 Superalimento aún no desbloqueado en tu Alacena
              </span>
              <span className="text-[11px] text-stone-400">
                Demuestra tu conocimiento ancestral para integrarlo a tu inventario
              </span>
            </div>

            {/* Primary Unlock CTA: Challenge Guardian Quiz (+150 XP) */}
            {onChallengeGuardian && (
              <button
                type="button"
                onClick={onChallengeGuardian}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:via-teal-500 hover:to-emerald-600 text-white font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-950/60 border border-emerald-400/40 flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
              >
                <Unlock className="w-4 h-4 text-emerald-200" />
                <span>Desafiar al Guardián (+150 XP)</span>
              </button>
            )}

            {/* Secondary Unlock CTA: Video Amauta */}
            {onUnlockWithVideo && (
              <button
                type="button"
                onClick={onUnlockWithVideo}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
              >
                <Video className="w-4 h-4 text-amber-400" />
                <span>Desbloquear con Sabiduría del Amauta (Video)</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {/* Unlocked Pantry Stepper & Gram Control */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-xl bg-stone-950 border border-stone-800">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-200 block leading-none">
                    Ración en Alacena
                  </span>
                  <span className="text-[10px] text-stone-400">
                    Stock disponible para recetas
                  </span>
                </div>
              </div>

              {/* Stepper controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onDecreaseStock && onDecreaseStock(50)}
                  disabled={pantryStockGrams <= 0}
                  className={`p-1.5 rounded-lg border transition ${
                    pantryStockGrams <= 0
                      ? 'bg-stone-900 border-stone-800 text-stone-600 cursor-not-allowed'
                      : 'bg-stone-800 hover:bg-stone-700 border-stone-700 text-stone-200 cursor-pointer active:scale-95'
                  }`}
                  title="Restar 50g"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>

                <div className="px-3 py-1 rounded-lg bg-[#14110f] border border-stone-700/80 min-w-[75px] text-center font-mono">
                  <span className="text-sm font-black text-emerald-400">
                    {pantryStockGrams}
                  </span>
                  <span className="text-[10px] text-stone-400 ml-1">g</span>
                </div>

                <button
                  type="button"
                  onClick={() => onAddStock && onAddStock(50)}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 cursor-pointer transition active:scale-95"
                  title="Sumar 50g"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Direct Link to Kitchen */}
            <div className="flex items-center gap-2">
              {onNavigateToKitchen && (
                <button
                  type="button"
                  onClick={() => onNavigateToKitchen(profile.ingredientId)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer"
                >
                  <ChefHat className="w-4 h-4" />
                  <span>Cocinar con {profile.commonName}</span>
                </button>
              )}

              {onOpenCodex && (
                <button
                  type="button"
                  onClick={onOpenCodex}
                  className="py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  title="Ver validación científica y fuentes académicas"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  <span>Códice</span>
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
