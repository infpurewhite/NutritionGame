import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X, CheckCircle2, WifiOff } from 'lucide-react';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_STORAGE_KEY = 'nutriandina_install_banner_dismissed_v1';

export const InstallAppBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);
  const [showFallbackGuide, setShowFallbackGuide] = useState<boolean>(false);

  useEffect(() => {
    try {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(standalone);

      if (sessionStorage.getItem(DISMISS_STORAGE_KEY) === 'true') {
        setIsDismissed(true);
      }
    } catch {
      // Safe fallback in restricted environments
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsDismissed(false);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowFallbackGuide(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallTap = async () => {
    haptics.trigger('selection');
    retroAudio.playStepSound();

    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
        }
      } catch {
        setShowFallbackGuide(true);
      }
    } else {
      setShowFallbackGuide(true);
    }
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    haptics.trigger('light');
    setIsDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  if (isInstalled || isDismissed) {
    return null;
  }

  return (
    <>
      {/* Native-Style Android Lite Snackbar Pill */}
      <div
        id="android-lite-install-banner"
        role="region"
        aria-label="Instalar aplicación Android Lite"
        className="px-3 pb-2 pt-1 z-30 shrink-0"
      >
        <div className="w-full rounded-2xl bg-gradient-to-r from-[#064e3b] via-[#142921] to-[#1c1917] border border-emerald-500/40 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.65)] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleInstallTap}
            className="flex-1 flex items-center gap-2.5 text-left min-w-0 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0 text-emerald-300 group-active:scale-95 transition-transform">
              <Download className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-stone-100 leading-tight truncate">
                Instalar NutriAndina Lite en tu Android (Juega sin conexión)
              </p>
              <p className="text-[9.5px] text-emerald-300/90 truncate mt-0.5 flex items-center gap-1">
                <WifiOff className="w-2.5 h-2.5 shrink-0" />
                <span>Acceso directo y 100% funcional sin internet</span>
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleInstallTap}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-[10px] tracking-tight transition active:scale-95 cursor-pointer whitespace-nowrap"
            >
              Instalar
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Cerrar aviso de instalación"
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-black/30 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Fallback Installation Sheet when native prompt is suppressed by browser/iframe */}
      {showFallbackGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs p-3"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-[#161311] border border-emerald-500/40 p-5 shadow-2xl text-stone-100 space-y-4 relative">
            <button
              type="button"
              onClick={() => setShowFallbackGuide(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-stone-900 text-stone-400 hover:text-stone-100 cursor-pointer"
              aria-label="Cerrar guía de instalación"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 id="install-guide-title" className="text-sm font-black text-stone-100">
                  Instalar NutriAndina Lite
                </h3>
                <p className="text-[11px] text-emerald-300">
                  Modo App Android & Juego Sin Conexión
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-stone-300 bg-stone-950/80 p-3.5 rounded-2xl border border-stone-800">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  En Chrome para Android, toca el menú <strong>⋮</strong> en la esquina superior.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Selecciona <strong>«Instalar aplicación»</strong> o{' '}
                  <strong>«Agregar a la pantalla principal»</strong>.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Ábrela desde tu pantalla de inicio para jugar a pantalla completa sin conexión.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFallbackGuide(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Entendido</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
