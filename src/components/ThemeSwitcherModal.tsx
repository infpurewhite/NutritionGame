import React from 'react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { ThemeModeSetting } from '../types/nutrition';
import {
  Sun,
  Moon,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  Palette,
  Eye,
  Info,
  Layers,
} from 'lucide-react';

interface ThemeSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeSwitcherModal: React.FC<ThemeSwitcherModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    themeSetting,
    resolvedTheme,
    themeStatus,
    setThemeSetting,
    toggleThemePreview,
  } = useNutritionGame();

  if (!isOpen) return null;

  const currentHour = themeStatus.currentLocalHour;
  const currentMinute = themeStatus.currentLocalMinute;
  const timeFormatted = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;

  const handleSelectSetting = (setting: ThemeModeSetting) => {
    setThemeSetting(setting);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#171412] border border-[#3d322b] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Aguayo Textile Ribbon */}
        <div className="h-2 w-full aguayo-ribbon shrink-0" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#2e2621] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="theme-modal-title"
                className="text-lg sm:text-xl font-black text-stone-100 font-serif"
              >
                Diseño Visual & Horario Local
              </h2>
              <p className="text-xs text-stone-400 mt-0.5">
                Cambio automático entre el diseño textil andino y el tema estándar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800/60 transition"
            aria-label="Cerrar ventana de temas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto no-scrollbar">
          {/* Current Local Time Status Banner */}
          <div className="p-4 rounded-2xl bg-[#1f1a16] border border-[#3d322b] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-stone-300 uppercase tracking-wider">
                  Hora local del dispositivo:
                </span>
                <span className="text-sm font-mono font-black text-amber-300 px-2 py-0.5 rounded-lg bg-amber-950/60 border border-amber-800/60">
                  {timeFormatted}
                </span>
              </div>

              {/* Day / Night Badge */}
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                  themeStatus.isDaytime
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                }`}
              >
                {themeStatus.isDaytime ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ciclo Solar Inti (Día)</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Ciclo Lunar Killa (Noche)</span>
                  </>
                )}
              </div>
            </div>

            {/* Visual Timeline of Solar / Lunar Transition */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-stone-400 font-semibold">
                <span>00:00 (Noche)</span>
                <span className="text-amber-400 font-bold">06:00 (Amanecer Solar)</span>
                <span className="text-amber-400 font-bold">18:59 (Ocaso)</span>
                <span>23:59 (Noche)</span>
              </div>

              <div className="h-3.5 w-full rounded-full bg-stone-900 border border-stone-800 overflow-hidden flex relative">
                {/* 00:00 to 06:00: Standard Night */}
                <div className="w-[25%] h-full bg-stone-800/90 flex items-center justify-center text-[9px] text-stone-400">
                  Estándar
                </div>
                {/* 06:00 to 19:00: Textile Day */}
                <div className="w-[54.2%] h-full aguayo-ribbon flex items-center justify-center text-[9px] font-bold text-white shadow-inner">
                  Textiles Andinos
                </div>
                {/* 19:00 to 24:00: Standard Night */}
                <div className="w-[20.8%] h-full bg-stone-800/90 flex items-center justify-center text-[9px] text-stone-400">
                  Estándar
                </div>

                {/* Current Time Pin Marker */}
                <div
                  className="absolute top-0 bottom-0 w-1.5 bg-white shadow-[0_0_8px_#ffffff] rounded-full transform -translate-x-1/2 z-10"
                  style={{
                    left: `${Math.min(
                      100,
                      Math.max(0, ((currentHour * 60 + currentMinute) / 1440) * 100)
                    )}%`,
                  }}
                  title={`Tu hora actual: ${timeFormatted}`}
                />
              </div>

              <div className="text-[11px] text-stone-400 flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                <span>Marcador blanco: tu hora local actual ({timeFormatted})</span>
              </div>
            </div>
          </div>

          {/* Setting Options */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-300 uppercase tracking-wider block">
              Modo de configuración del tema:
            </label>

            {/* Option 1: Auto (Based on user local time) */}
            <button
              type="button"
              onClick={() => handleSelectSetting('auto')}
              className={`w-full text-left p-4 rounded-2xl border transition relative cursor-pointer ${
                themeSetting === 'auto'
                  ? 'bg-[#221c18] border-amber-500/70 shadow-lg shadow-amber-950/20 ring-1 ring-amber-500/40'
                  : 'bg-[#1a1614] border-[#2e2621] hover:border-[#4d3d34] hover:bg-[#1f1a17]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-100 text-sm">
                        Automático según hora local
                      </span>
                      <span className="text-[10px] uppercase font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md border border-amber-500/30">
                        Recomendado
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      Sincroniza la apariencia con tu entorno:
                      <br />
                      • <strong className="text-amber-300">06:00 a 18:59</strong>: Diseño Textil Andino (Aguayo ceremonial).
                      <br />
                      • <strong className="text-indigo-300">19:00 a 05:59</strong>: Tema Estándar (Sobrio y descansado).
                    </p>
                    <div className="mt-2 text-[11px] font-semibold text-stone-300 bg-stone-900/60 p-2 rounded-xl border border-stone-800">
                      Estado actual: {themeStatus.scheduleDescription}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 mt-1">
                  {themeSetting === 'auto' ? (
                    <CheckCircle2 className="w-5 h-5 text-amber-400" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-stone-600" />
                  )}
                </div>
              </div>
            </button>

            {/* Option 2: Always Andean Textile Theme */}
            <button
              type="button"
              onClick={() => handleSelectSetting('textile')}
              className={`w-full text-left p-4 rounded-2xl border transition relative cursor-pointer ${
                themeSetting === 'textile'
                  ? 'bg-[#221c18] border-rose-500/70 shadow-lg shadow-rose-950/20 ring-1 ring-rose-500/40'
                  : 'bg-[#1a1614] border-[#2e2621] hover:border-[#4d3d34] hover:bg-[#1f1a17]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-100 text-sm">
                        Diseño Textil Andino (Fijo)
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      Mantiene permanentemente los ribetes de aguayo multicolor, tramas de telar, tintes ancestrales (cochinilla, ocre, esmeralda, púrpura andino) y acentos festivos las 24 horas.
                    </p>
                    {/* Micro aguayo stripe preview */}
                    <div className="mt-2.5 h-2 w-36 rounded-full aguayo-ribbon" />
                  </div>
                </div>

                <div className="shrink-0 mt-1">
                  {themeSetting === 'textile' ? (
                    <CheckCircle2 className="w-5 h-5 text-rose-400" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-stone-600" />
                  )}
                </div>
              </div>
            </button>

            {/* Option 3: Always Standard Theme */}
            <button
              type="button"
              onClick={() => handleSelectSetting('standard')}
              className={`w-full text-left p-4 rounded-2xl border transition relative cursor-pointer ${
                themeSetting === 'standard'
                  ? 'bg-[#221c18] border-stone-400/70 shadow-lg ring-1 ring-stone-400/40'
                  : 'bg-[#1a1614] border-[#2e2621] hover:border-[#4d3d34] hover:bg-[#1f1a17]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-stone-700/30 text-stone-300 shrink-0 mt-0.5">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-100 text-sm">
                        Tema Estándar (Fijo)
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      Mantiene una estética contemporánea, sobria y minimalista sobre lienzo obsidiana, con bordes discretos de piedra y líneas sutiles sin ribetes textiles saturados.
                    </p>
                    {/* Micro standard line preview */}
                    <div className="mt-2.5 h-1.5 w-36 rounded-full bg-stone-700 border border-stone-600" />
                  </div>
                </div>

                <div className="shrink-0 mt-1">
                  {themeSetting === 'standard' ? (
                    <CheckCircle2 className="w-5 h-5 text-stone-300" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-stone-600" />
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Instant Theme Preview / Test Button */}
          <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-800/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Eye className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-stone-200 block">
                  Tema activo en pantalla:
                </span>
                <span className="text-xs text-amber-400 font-semibold">
                  {resolvedTheme === 'textile' ? '🎨 Diseño Textil Andino' : '🏛️ Tema Estándar'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleThemePreview}
              className="px-3 py-1.5 rounded-xl bg-[#241e1a] hover:bg-[#2e2621] border border-amber-500/40 text-amber-300 text-xs font-bold transition shadow-sm cursor-pointer shrink-0"
              title="Alternar entre ambos temas para comprobar la transición visual"
            >
              Probar transición ahora
            </button>
          </div>

          {/* Cultural Ancestral Context */}
          <div className="p-3.5 rounded-2xl bg-[#14110f] border border-[#27211d] text-xs text-stone-400 space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold">
              <Info className="w-3.5 h-3.5" />
              <span>Cosmovisión Andina del Ritmo Circadiano</span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-stone-400">
              En las comunidades aymaras y quechuas, la vida cotidiana se acompasa con la rotación del Sol (Tata Inti): la mañana y la tarde despiertan el brillo de los tintes vegetales en los telares y el consumo de granos energéticos (Quinua, Cañahua). Al caer la noche (Killa), el cuerpo reposa en calma con infusiones digestivas (Muña) y serenidad visual.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#2e2621] bg-[#14110f] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition shadow-md cursor-pointer"
          >
            Listo / Aplicar
          </button>
        </div>
      </div>
    </div>
  );
};
