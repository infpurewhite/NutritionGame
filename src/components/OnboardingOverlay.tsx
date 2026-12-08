import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  Award,
  Users,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Flame,
  CheckCircle2,
  ArrowRight,
  Mountain,
  Dna,
  Share2,
  UtensilsCrossed,
  Zap,
  HelpCircle,
} from 'lucide-react';
import { ActiveTab } from './Navbar';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';

interface OnboardingOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

interface StepContent {
  stepIndex: number;
  tabId: ActiveTab;
  tabName: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: {
    icon: React.ElementType;
    title: string;
    detail: string;
  }[];
  actionLabel: string;
  aguayoAccent: string;
}

export const OnboardingOverlay: React.FC<OnboardingOverlayProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  // Interactive micro-states for each step preview
  const [selectedPantrySample, setSelectedPantrySample] = useState<'canahua' | 'tarwi' | 'chuno'>('canahua');
  const [simPairActive, setSimPairActive] = useState(true);
  const [copiedCodePreview, setCopiedCodePreview] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentStep((prev) => Math.min(prev + 1, 2));
      } else if (e.key === 'ArrowLeft') {
        setCurrentStep((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps: StepContent[] = [
    {
      stepIndex: 0,
      tabId: 'pantry',
      tabName: 'Alacena Virtual',
      badge: 'Paso 1 de 3: Biodiversidad & Stock',
      title: 'Tu Despensa Ancestral de Superalimentos',
      subtitle: 'Nutrición precisa adaptada a la geografía y genética de Bolivia',
      description:
        'Explora más de una docena de cultivos milenarios de los Salares, Altiplano, Valles y Yungas. Cada alimento incluye análisis de biodisponibilidad molecular, control de existencias en gramos y filtros por objetivo de salud.',
      highlights: [
        {
          icon: Mountain,
          title: 'Origen y pisos ecológicos',
          detail: 'Desde los 4.000m de la Puna hasta los fértiles valles cálidos.',
        },
        {
          icon: Dna,
          title: 'Genética andina e hipoxia',
          detail: 'Hierro de alta absorción, almidón resistente y sinergias protectoras.',
        },
        {
          icon: Layers,
          title: 'Gestión de inventario',
          detail: 'Monitorea tus gramos disponibles para cocinar recetas reales.',
        },
      ],
      actionLabel: 'Explorar Alacena Virtual',
      aguayoAccent: 'from-amber-600 via-amber-500 to-orange-600',
    },
    {
      stepIndex: 1,
      tabId: 'challenges',
      tabName: 'Desafíos & Trivia',
      badge: 'Paso 2 de 3: Gamificación & Ciencia',
      title: 'Retos Diarios y Simulador de Altura',
      subtitle: 'Pon a prueba tu balance nutricional y supera los 3.600 metros',
      description:
        'Cumple misiones nutricionales cada día, desafía el simulador de oxígeno celular a gran altitud y demuestra tu sabiduría en la Trivia del Chasqui para ganar puntos XP, subir de nivel y desbloquear medallas exclusivas.',
      highlights: [
        {
          icon: Flame,
          title: 'Simulador de Oxígeno (3.600m+)',
          detail: 'Combina alimentos para maximizar el transporte de O₂ en sangre.',
        },
        {
          icon: Zap,
          title: 'Trivia del Chasqui',
          detail: 'Cuestionarios históricos y biológicos con retroalimentación inmediata.',
        },
        {
          icon: Award,
          title: '10 Niveles y Medallas',
          detail: 'Evoluciona desde Kallampa (Brote) hasta Willka Amauta (Sabio Solar).',
        },
      ],
      actionLabel: 'Probar Desafíos y Retos',
      aguayoAccent: 'from-emerald-600 via-teal-500 to-amber-500',
    },
    {
      stepIndex: 2,
      tabId: 'community',
      tabName: 'Comunidad & Recetas',
      badge: 'Paso 3 de 3: Colaboración & Cocina',
      title: 'Cocina Interactiva y Recetas Colaborativas',
      subtitle: 'Crea, prepara paso a paso y comparte tus creaciones andinas',
      description:
        'Sigue la cocina guiada con temporizadores andinos que descuentan ingredientes de tu alacena, publica tus propias recetas familiares o impórtalas al instante mediante códigos compactos compartidos por la comunidad.',
      highlights: [
        {
          icon: UtensilsCrossed,
          title: 'Cocina guiada con temporizador',
          detail: 'Instrucciones paso a paso con consumo automático de stock.',
        },
        {
          icon: Users,
          title: 'Comunidad por departamentos',
          detail: 'Tabla de posiciones y creaciones desde La Paz hasta Tarija.',
        },
        {
          icon: Share2,
          title: 'Intercambio por códigos compactos',
          detail: 'Exporta e importa recetas en segundos sin depender de servidores.',
        },
      ],
      actionLabel: 'Ir a Recetas Colaborativas',
      aguayoAccent: 'from-rose-600 via-pink-500 to-amber-500',
    },
  ];

  const currentStepData = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleJumpToTab = (tab: ActiveTab) => {
    onNavigateTab(tab);
    onClose();
  };

  return (
    <div
      id="onboarding-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-step-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#171310] border border-amber-500/40 shadow-2xl shadow-black/80 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Aguayo woven decorative ribbon */}
        <div className="h-1.5 w-full aguayo-ribbon shrink-0" />

        {/* Ambient background halos */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-3 border-b border-stone-800/80 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-stone-950 flex items-center justify-center font-bold text-xs shadow-md">
              <Sparkles className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block leading-tight">
                Guía Rápida de Bienvenida
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-stone-200 font-serif">
                Descubre NutriAndina Bolivia
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              id="onboarding-skip-btn"
              onClick={onClose}
              className="text-xs text-stone-400 hover:text-stone-200 underline transition cursor-pointer"
            >
              Omitir tour
            </button>
            <button
              type="button"
              id="onboarding-close-icon-btn"
              onClick={onClose}
              className="p-1.5 rounded-full text-stone-400 hover:text-stone-100 hover:bg-stone-800/80 transition cursor-pointer"
              aria-label="Cerrar tour"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stepper Tabs / Progress Indicator */}
        <div className="px-4 sm:px-6 pt-3 pb-1 shrink-0">
          <div className="grid grid-cols-3 gap-2">
            {steps.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPassed = idx < currentStep;
              return (
                <button
                  key={step.tabId}
                  type="button"
                  id={`onboarding-step-pill-${idx}`}
                  onClick={() => setCurrentStep(idx)}
                  className={`py-2 px-2 sm:px-3 rounded-xl text-left border transition cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-amber-500/15 border-amber-500/60 shadow-sm'
                      : isPassed
                      ? 'bg-stone-900/90 border-stone-700/60 text-stone-400'
                      : 'bg-stone-900/40 border-stone-800/60 text-stone-500 hover:bg-stone-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider ${
                        isActive ? 'text-amber-400' : isPassed ? 'text-emerald-400' : 'text-stone-500'
                      }`}
                    >
                      {isPassed ? '✓ Paso ' + (idx + 1) : `0${idx + 1}`}
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                    )}
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs font-bold truncate mt-0.5 ${
                      isActive ? 'text-stone-100' : 'text-stone-300'
                    }`}
                  >
                    {step.tabName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-4 sm:px-6 py-3 space-y-4 text-left flex-1 min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* Step Header */}
              <div>
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10.5px] font-bold">
                  <span>{currentStepData.badge}</span>
                </div>
                <h3
                  id="onboarding-step-title"
                  className="text-lg sm:text-xl font-black text-stone-100 font-serif tracking-tight mt-1.5"
                >
                  {currentStepData.title}
                </h3>
                <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                  {currentStepData.subtitle}
                </p>
                <p className="text-xs sm:text-[13px] text-stone-300 leading-relaxed mt-2">
                  {currentStepData.description}
                </p>
              </div>

              {/* Step-Specific Interactive Micro-Preview */}
              {currentStep === 0 && (
                <div className="p-3 sm:p-3.5 rounded-2xl bg-stone-900/90 border border-amber-500/20 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      <span>Micro-Prueba: Selecciona un superalimento</span>
                    </span>
                    <span className="text-[10px] text-stone-400">Toca para probar</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPantrySample('canahua')}
                      className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                        selectedPantrySample === 'canahua'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200'
                          : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <span className="text-base block">🌾</span>
                      <span className="text-[11px] font-bold block">Cañahua</span>
                      <span className="text-[9px] text-amber-300 block font-mono">13mg Hierro</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPantrySample('tarwi')}
                      className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                        selectedPantrySample === 'tarwi'
                          ? 'bg-sky-500/20 border-sky-500 text-sky-200'
                          : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <span className="text-base block">🌱</span>
                      <span className="text-[11px] font-bold block">Tarwi</span>
                      <span className="text-[9px] text-sky-300 block font-mono">51% Proteína</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPantrySample('chuno')}
                      className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                        selectedPantrySample === 'chuno'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                          : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <span className="text-base block">🥔</span>
                      <span className="text-[11px] font-bold block">Chuño</span>
                      <span className="text-[9px] text-emerald-300 block font-mono">Prebiótico RS3</span>
                    </button>
                  </div>

                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800/80 text-[11px] text-stone-300 leading-normal">
                    {selectedPantrySample === 'canahua' && (
                      <p>
                        🌾 <strong className="text-amber-300">Cañahua Real:</strong> Grano de resistencia a heladas extremas (-10°C). Multiplica la ferritina sin elevar el hematocrito excesivo en la altura.
                      </p>
                    )}
                    {selectedPantrySample === 'tarwi' && (
                      <p>
                        🌱 <strong className="text-sky-300">Tarwi (Chocho):</strong> Lupino andino con índice glucémico prácticamente plano. Ideal para regular la glucosa y generar saciedad prolongada.
                      </p>
                    )}
                    {selectedPantrySample === 'chuno' && (
                      <p>
                        🥔 <strong className="text-emerald-300">Chuño Negro / Tunta:</strong> Almidón retrógrado liofilizado que nutre el microbioma colónico y produce butirato antiinflamatorio.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="p-3 sm:p-3.5 rounded-2xl bg-stone-900/90 border border-emerald-500/20 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-300 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Micro-Prueba: Sinergia de Altura (3.600m+)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSimPairActive(!simPairActive)}
                      className="text-[10px] text-emerald-400 font-bold hover:underline cursor-pointer"
                    >
                      {simPairActive ? 'Separar' : 'Activar Sinergia'}
                    </button>
                  </div>

                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800/80 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-stone-300">
                        {simPairActive ? '🌾 Cañahua + 🍋 Tumbo Andino' : '🌾 Cañahua sin ácido ascórbico'}
                      </span>
                      <span
                        className={`font-black font-mono px-2 py-0.5 rounded text-[10px] ${
                          simPairActive
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        {simPairActive ? 'Eficiencia 98% (Óptima)' : 'Eficiencia 42% (Baja absorción)'}
                      </span>
                    </div>

                    <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          simPairActive
                            ? 'bg-gradient-to-r from-amber-500 via-emerald-400 to-teal-400 w-[98%]'
                            : 'bg-stone-600 w-[42%]'
                        }`}
                      />
                    </div>
                    <p className="text-[10px] text-stone-400 leading-tight">
                      {simPairActive
                        ? '✨ La vitamina C del tumbo reduce el hierro a Fe²⁺, permitiendo la adaptación fisiológica a la hipoxia altiplánica.'
                        : '⚠️ El hierro férrico vegetal requiere acompañamiento ácido para multiplicarse.'}
                    </p>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="p-3 sm:p-3.5 rounded-2xl bg-stone-900/90 border border-rose-500/20 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-300 flex items-center gap-1.5">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-rose-400" />
                      <span>Micro-Prueba: Receta Colaborativa</span>
                    </span>
                    <span className="text-[10px] text-stone-400">Pesque de Quinua Real</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800/80 flex items-center justify-between gap-3 text-[11px]">
                    <div>
                      <span className="font-bold text-stone-200 block">
                        Pesque con Espuma de Tarwi
                      </span>
                      <span className="text-[10px] text-stone-400 block">
                        Cocción guiada • Descuenta 150g de tu alacena
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCopiedCodePreview(true);
                        setTimeout(() => setCopiedCodePreview(false), 2000);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[10.5px] font-bold transition flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copiedCodePreview ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>¡Código Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 text-amber-400" />
                          <span>Compartir Código</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Key Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {currentStepData.highlights.map((h, i) => {
                  const Icon = h.icon;
                  return (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-stone-200 text-xs">
                        <Icon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{h.title}</span>
                      </div>
                      <p className="text-[10.5px] text-stone-400 leading-snug">
                        {h.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Navigation Controls */}
        <div className="px-4 sm:px-6 py-3 border-t border-stone-800/90 bg-stone-950/90 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          {/* Quick jump to the tab */}
          <button
            type="button"
            id="onboarding-jump-to-tab-btn"
            onClick={() => handleJumpToTab(currentStepData.tabId)}
            className="w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-amber-300 font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <span>{currentStepData.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2">
            {currentStep > 0 && (
              <button
                type="button"
                id="onboarding-prev-step-btn"
                onClick={handlePrev}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 font-semibold text-xs inline-flex items-center justify-center gap-1 cursor-pointer transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
            )}

            <button
              type="button"
              id="onboarding-next-step-btn"
              onClick={handleNext}
              className={`flex-1 sm:flex-initial min-h-[44px] px-5 py-2 rounded-xl font-black text-xs text-stone-950 tracking-wide transition shadow-lg inline-flex items-center justify-center gap-1.5 cursor-pointer bg-gradient-to-r ${currentStepData.aguayoAccent} hover:opacity-95 active:scale-[0.98]`}
            >
              <span>{currentStep === steps.length - 1 ? '¡Comenzar NutriAndina!' : 'Siguiente Paso'}</span>
              {currentStep < steps.length - 1 ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
