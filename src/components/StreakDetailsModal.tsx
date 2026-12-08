import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  X,
  Sparkles,
  ShieldCheck,
  Calendar,
  Award,
  Zap,
  CheckCircle2,
  ArrowRight,
  Scroll,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { haptics } from '../utils/haptics';
import { ActiveTab } from './Navbar';

interface StreakDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: ActiveTab) => void;
}

export const StreakDetailsModal: React.FC<StreakDetailsModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const { state, setIsChasquiQuestsOpen } = useNutritionGame();

  if (!isOpen) return null;

  const currentStreak = state.currentStreak || 1;
  const multiplier = currentStreak >= 7 ? '2.0' : currentStreak >= 3 ? '1.5' : '1.2';

  // Days of week representation
  const daysOfWeek = [
    { label: 'Lun', active: currentStreak >= 1 },
    { label: 'Mar', active: currentStreak >= 2 },
    { label: 'Mié', active: currentStreak >= 3 },
    { label: 'Jue', active: currentStreak >= 4 },
    { label: 'Vie', active: currentStreak >= 5 },
    { label: 'Sáb', active: currentStreak >= 6 },
    { label: 'Dom', active: currentStreak >= 7 },
  ];

  const milestones = [
    { days: 3, reward: '+100 XP & Multiplicador x1.5', achieved: currentStreak >= 3 },
    { days: 5, reward: '+200 XP & Ingrediente Raro en Alacena', achieved: currentStreak >= 5 },
    { days: 7, reward: 'Medalla Guardián del Altiplano (+300 XP)', achieved: currentStreak >= 7 },
    { days: 14, reward: 'Título Ancestral "Chasqui Supremo" & x2.0 XP', achieved: currentStreak >= 14 },
  ];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="streak-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-[420px] rounded-3xl bg-[#120e0c] border-2 border-orange-500/50 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Top Aguayo Ribbon */}
          <div className="h-1.5 aguayo-ribbon shrink-0" />

          {/* Header */}
          <div className="p-4 border-b border-[#2b211a] bg-[#18120e] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/40">
                <Flame className="w-5 h-5 fill-orange-500 text-orange-400 animate-pulse" />
              </div>
              <div>
                <h3 id="streak-modal-title" className="text-sm font-black text-stone-100 font-serif">
                  Racha de Exploración Andina
                </h3>
                <p className="text-[10px] text-stone-400">
                  Sabiduría constante para tu biología de altura
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                haptics.trigger('light');
                onClose();
              }}
              className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            {/* Big Flame Streak Display */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#24160f] to-[#140d09] border border-orange-500/40 p-5 text-center shadow-lg space-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-radial from-orange-500/10 via-transparent to-transparent pointer-events-none" />

              <div className="inline-flex items-center justify-center p-3 rounded-full bg-orange-500/20 border-2 border-orange-500/60 shadow-[0_0_25px_rgba(249,115,22,0.4)]">
                <Flame className="w-10 h-10 fill-orange-500 text-orange-400 animate-bounce" />
              </div>

              <div>
                <div className="text-3xl sm:text-4xl font-black text-orange-200 font-serif tracking-tight">
                  {currentStreak} {currentStreak === 1 ? 'Día' : 'Días'}
                </div>
                <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mt-0.5">
                  ¡Racha Activa!
                </div>
              </div>

              {/* Multiplier Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-950/80 border border-orange-500/50 text-[11px] font-bold text-orange-300">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Multiplicador de XP actual:</span>
                <span className="font-mono text-amber-300 font-extrabold">x{multiplier}</span>
              </div>
            </div>

            {/* 7-Day Week Tracking Dots */}
            <div className="p-3.5 rounded-2xl bg-[#17110e] border border-[#2e231b] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-stone-300">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Progreso Semanal</span>
                </span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Día asegurado hoy
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5 pt-1">
                {daysOfWeek.map((day, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded-xl text-center border flex flex-col items-center gap-1 transition ${
                      day.active
                        ? 'bg-orange-950/50 border-orange-500/50 text-orange-300 shadow-sm'
                        : 'bg-[#100c0a] border-[#251d17] text-stone-500'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{day.label}</span>
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                        day.active
                          ? 'bg-orange-500 text-stone-950 font-bold'
                          : 'bg-stone-800 text-stone-600'
                      }`}
                    >
                      {day.active ? '🔥' : '•'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones List */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-stone-300 uppercase tracking-wide flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Hitos de Racha Próximos</span>
              </h4>

              <div className="space-y-1.5">
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      m.achieved
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                        : 'bg-[#15100e] border-[#291f19] text-stone-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold ${
                          m.achieved
                            ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        {m.days}d
                      </div>
                      <span className={`text-[11px] ${m.achieved ? 'font-bold text-stone-200' : ''}`}>
                        {m.reward}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {m.achieved ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <span className="text-[10px] text-stone-500 font-mono">
                          Faltan {Math.max(0, m.days - currentStreak)}d
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-4 bg-[#16100d] border-t border-[#2b211a] space-y-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                setIsChasquiQuestsOpen(true);
              }}
              className="w-full py-2.5 px-4 rounded-2xl bg-[#231a15] hover:bg-[#2e221b] border border-amber-500/50 hover:border-amber-400 text-amber-300 font-bold text-xs transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Scroll className="w-4 h-4 text-amber-400" />
              <span>Ver Misiones del Chasqui (Ventana Emergente)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (onNavigateTab) {
                  onNavigateTab('exploration');
                }
              }}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explorar Hoy para Mantener la Racha</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
