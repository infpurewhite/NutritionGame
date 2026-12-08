import React, { useState } from 'react';
import {
  BellRing,
  Clock,
  Droplets,
  Flame,
  ShieldCheck,
  X,
  Smartphone,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { getDailyGoalReminderContent } from '../services/nutritionPushService';

interface NotificationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationSettingsModal: React.FC<NotificationSettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    state,
    activeGoalDef,
    toggleNotifications,
    triggerAltitudeHydrationReminder,
    triggerDailyNutritionGoalReminder,
    setNotificationReminderHour,
    isServiceWorkerActive,
    isPushSupported,
    notificationPermission,
  } = useNutritionGame();

  const [isToggling, setIsToggling] = useState(false);
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentReminderHour = state.notificationReminderHour || 13;

  // Generate live preview of the message for the user's active goal
  const previewContent = getDailyGoalReminderContent(
    state.activeGoal,
    state.playerName,
    state.playerAltitudeMeters
  );

  const handleToggle = async () => {
    setIsToggling(true);
    const newState = !state.notificationsEnabled;
    const ok = await toggleNotifications(newState);
    setIsToggling(false);
    if (newState && ok) {
      setSuccessMsg('¡Notificaciones Push activadas en el Service Worker de la PWA!');
    } else if (newState && !ok) {
      setSuccessMsg('Permiso de notificación no otorgado en el navegador. Se mostrarán en la app.');
    } else {
      setSuccessMsg('Recordatorios diarios desactivados.');
    }
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const handleTestGoalPush = async () => {
    setIsSendingTest(true);
    try {
      await triggerDailyNutritionGoalReminder();
      setSuccessMsg(`¡Notificación push enviada mediante el Service Worker para tu meta de ${activeGoalDef.shortTitle}!`);
    } catch {
      setSuccessMsg('Se despachó el recordatorio dentro de la aplicación.');
    } finally {
      setIsSendingTest(false);
      setTimeout(() => setSuccessMsg(null), 4500);
    }
  };

  const handleTestHydration = async () => {
    setIsSendingTest(true);
    try {
      await triggerAltitudeHydrationReminder();
      setSuccessMsg('¡Alerta de hidratación en altura enviada vía Service Worker!');
    } catch {
      setSuccessMsg('Aviso de hidratación enviado en pantalla.');
    } finally {
      setIsSendingTest(false);
      setTimeout(() => setSuccessMsg(null), 4500);
    }
  };

  const handleHourChange = (newHour: number) => {
    setNotificationReminderHour(newHour);
    setSuccessMsg(`Hora del recordatorio actualizada a las ${String(newHour).padStart(2, '0')}:00.`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-3xl bg-stone-900 border border-amber-500/30 p-5 sm:p-7 shadow-2xl text-stone-100 relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-100 rounded-full hover:bg-stone-800 transition cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30 shadow-inner">
            <BellRing className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-stone-100">Servicio de Notificaciones Push</h3>
              <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                PWA SW
              </span>
            </div>
            <p className="text-xs text-stone-400">Recordatorios diarios adaptados a tu objetivo nutricional andino</p>
          </div>
        </div>

        {/* Success / Alert Banner */}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2.5 shadow-sm animate-in fade-in">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="font-medium">{successMsg}</span>
          </div>
        )}

        <div className="space-y-4 text-xs text-stone-300">
          {/* Service Worker Status Pill Bar */}
          <div className="p-3 rounded-2xl bg-[#141210] border border-stone-800 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-stone-200">Estado del Service Worker:</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              {isServiceWorkerActive ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-bold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Service Worker Activo
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-500/40 font-medium">
                  <Clock className="w-3 h-3 text-amber-400" />
                  Registrando SW PWA
                </span>
              )}

              {notificationPermission === 'granted' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-950/80 text-sky-300 border border-sky-500/40 font-semibold text-[10px]">
                  Permiso Concedido
                </span>
              ) : notificationPermission === 'denied' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/40 font-semibold text-[10px]">
                  <AlertCircle className="w-3 h-3 text-rose-400" />
                  Bloqueado en navegador
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-800 text-stone-300 border border-stone-700 text-[10px]">
                  Pendiente
                </span>
              )}
            </div>
          </div>

          {/* Master Notification Toggle */}
          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 flex items-center justify-between">
            <div className="pr-3">
              <span className="font-semibold text-stone-200 block text-sm">Recordatorios Automáticos</span>
              <span className="text-stone-400 text-xs">
                {state.notificationsEnabled
                  ? 'Activos: El Service Worker enviará avisos diarios y alertas de hidratación.'
                  : 'Desactivados: No recibirás notificaciones programadas.'}
              </span>
            </div>
            <button
              onClick={handleToggle}
              disabled={isToggling}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                state.notificationsEnabled ? 'bg-amber-600' : 'bg-stone-700'
              }`}
              title={state.notificationsEnabled ? 'Desactivar notificaciones' : 'Activar notificaciones'}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  state.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Daily Schedule Selector */}
          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-stone-200 font-semibold text-xs">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Horario del Recordatorio Diario</span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                {String(currentReminderHour).padStart(2, '0')}:00
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              El Service Worker verificará tu horario preferido para motivarte a consumir tus superalimentos y registrar tu plato andino.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {[
                { hour: 8, label: '08:00 AM', desc: 'Desayuno del Chasqui (Energía)' },
                { hour: 12, label: '12:00 PM', desc: 'Mediodía (Sopa Reconstituyente)' },
                { hour: 13, label: '01:00 PM', desc: 'Almuerzo Andino Principal' },
                { hour: 19, label: '07:00 PM', desc: 'Cena Liviana / Infusión de Muña' },
              ].map((slot) => {
                const isSelected = currentReminderHour === slot.hour;
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    onClick={() => handleHourChange(slot.hour)}
                    className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-amber-950/40 border-amber-500/60 text-amber-200 font-medium ring-1 ring-amber-500/40 shadow-sm'
                        : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:bg-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-mono">{slot.label}</span>
                      {isSelected && (
                        <span className="text-[10px] bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded font-black">
                          Activo
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-stone-400 mt-1">{slot.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Notification Preview Based on Active Nutritional Goal */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1c1613] via-stone-900 to-[#191512] border border-amber-500/40 space-y-3 relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-300">
                  Vista Previa Push: {activeGoalDef.title}
                </span>
              </div>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-stone-950/90 text-stone-300 border border-stone-700">
                Simulación SO
              </span>
            </div>

            {/* Simulated Native Push Notification Banner */}
            <div className="p-3.5 rounded-xl bg-stone-950/90 border border-stone-700/80 shadow-md space-y-2">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-base">
                  🌾
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-100">{previewContent.title}</span>
                    <span className="text-[10px] text-stone-500 font-mono">ahora</span>
                  </div>
                  <p className="text-[11px] text-stone-300 leading-relaxed mt-0.5">
                    {previewContent.body}
                  </p>
                </div>
              </div>

              {/* Notification action buttons preview */}
              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-stone-800/80 text-[10px]">
                <span className="px-2 py-1 rounded bg-stone-900 border border-stone-700 text-stone-300 font-medium">
                  🌾 Ver Alacena
                </span>
                <span className="px-2 py-1 rounded bg-stone-900 border border-stone-700 text-stone-300 font-medium">
                  🍲 Cocinar Receta
                </span>
                <span className="text-stone-400 ml-auto italic text-[10px]">
                  {previewContent.tip}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-stone-400">Superalimentos sugeridos:</span>
              {previewContent.recommendedSuperfoods.map((food) => (
                <span
                  key={food}
                  className="px-2 py-0.5 rounded-md bg-amber-950/50 border border-amber-700/40 text-amber-300 font-semibold text-[10px]"
                >
                  {food}
                </span>
              ))}
            </div>

            {/* Push Test Action Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                disabled={isSendingTest}
                onClick={handleTestGoalPush}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition shadow-md cursor-pointer disabled:opacity-60"
              >
                <Zap className="w-4 h-4 text-stone-950" />
                <span>Probar Recordatorio Push vía SW</span>
              </button>

              <button
                type="button"
                disabled={isSendingTest}
                onClick={handleTestHydration}
                className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600/80 text-stone-200 font-medium text-xs flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-60"
                title="Alerta de hidratación según altitud boliviana"
              >
                <Droplets className="w-3.5 h-3.5 text-sky-400" />
                <span>Alerta Hidratación ({state.playerAltitudeMeters}m)</span>
              </button>
            </div>
          </div>

          {/* Streak motivation */}
          <div className="flex items-center gap-2.5 text-[11px] text-stone-400 p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80">
            <Flame className="w-4 h-4 text-orange-400 shrink-0" />
            <span>
              Racha activa: <strong>{state.currentStreak} días consecutivos</strong>. Cada recordatorio completado suma <strong>+15 XP</strong> de consistencia andina.
            </span>
          </div>
        </div>

        {/* Footer */}
        <button
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-gradient-to-r from-stone-800 to-stone-700 hover:from-stone-700 hover:to-stone-600 py-2.5 text-xs font-bold text-stone-100 transition cursor-pointer border border-stone-600/40"
        >
          Guardar Configuración y Cerrar
        </button>
      </div>
    </div>
  );
};
