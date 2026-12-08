import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Volume2,
  CheckCircle2,
  Tv,
  HeartHandshake,
  ShieldCheck,
  Flame,
  Award,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

interface RewardedAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseXP: number;
  onClaimDoubleXP: (bonusXP: number) => void;
  contextTitle?: string;
}

interface AdCampaign {
  id: string;
  sponsorName: string;
  region: string;
  tagline: string;
  badge: string;
  highlightText: string;
  culturalPraise: string;
  emoji: string;
  bgGradient: string;
}

const ETHICAL_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'oruro_quinoa',
    sponsorName: 'Asociación de Productores de Quinua Real de Oruro',
    region: 'Salinas de Garci Mendoza, Oruro (3.720 msnm)',
    tagline: 'Preservando la semilla de oro del Altiplano Sur sin agroquímicos ni pesticidas sintéticos.',
    badge: 'Comercio Justo & Soberanía',
    highlightText: '100% Orgánica • Cosecha Comunitaria en Bofedales',
    culturalPraise: 'Tu atención ayuda a remunerar dignamente a 140 familias productoras aymaras.',
    emoji: '🌾',
    bgGradient: 'from-amber-950/70 via-stone-900 to-[#1b140f]',
  },
  {
    id: 'yungas_agroforestry',
    sponsorName: 'Cooperativa Bio-Yungas & Café Agroforestal',
    region: 'Caranavi y Coroico, La Paz (1.450 msnm)',
    tagline: 'Cultivo bajo sombra andina que protege las cuencas hídricas y los bosques nublados.',
    badge: 'Protección Biocultural',
    highlightText: 'Sombra Nativa • Conservación del Oso Jukumari',
    culturalPraise: 'Apoyando la regeneración de suelos andinos frente a la erosión de altura.',
    emoji: '🌿',
    bgGradient: 'from-emerald-950/70 via-stone-900 to-[#0e1713]',
  },
  {
    id: 'cochabamba_seeds',
    sponsorName: 'Red de Custodios de Semillas Nativas de los Valles',
    region: 'Tarata y Cliza, Cochabamba (2.550 msnm)',
    tagline: 'Salvaguarda de más de 30 variedades endémicas de maíz, tarwi y papas nativas.',
    badge: 'Banco Vivo de Semillas',
    highlightText: 'Patrimonio Genético Ancestral Boliviano',
    culturalPraise: 'Conservando la herencia milenaria para la seguridad alimentaria del país.',
    emoji: '🌽',
    bgGradient: 'from-rose-950/70 via-stone-900 to-[#190f14]',
  },
];

export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  isOpen,
  onClose,
  baseXP,
  onClaimDoubleXP,
  contextTitle = 'Logro Andino',
}) => {
  const [adDurationSeconds] = useState(4);
  const [secondsRemaining, setSecondsRemaining] = useState(adDurationSeconds);
  const [adFinished, setAdFinished] = useState(false);
  const [activeCampaignIndex, setActiveCampaignIndex] = useState(0);

  // Rotate campaign on open
  useEffect(() => {
    if (isOpen) {
      const randomIdx = Math.floor(Math.random() * ETHICAL_CAMPAIGNS.length);
      setActiveCampaignIndex(randomIdx);
      setSecondsRemaining(adDurationSeconds);
      setAdFinished(false);
      haptics.trigger('light');
    }
  }, [isOpen, adDurationSeconds]);

  // Countdown timer
  useEffect(() => {
    if (!isOpen || adFinished) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setAdFinished(true);
          haptics.trigger('success');
          retroAudio.playCollectSound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, adFinished]);

  if (!isOpen) return null;

  const campaign = ETHICAL_CAMPAIGNS[activeCampaignIndex];
  const progressPercent = Math.min(
    100,
    Math.round(((adDurationSeconds - secondsRemaining) / adDurationSeconds) * 100)
  );

  const handleConfirmDoubleXP = () => {
    haptics.trigger('success');
    retroAudio.playSuccessSound();

    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6'],
      });
    } catch {
      // safe fallback
    }

    onClaimDoubleXP(baseXP);
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ad-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-[420px] rounded-3xl bg-[#110d0b] border-2 border-amber-500/50 shadow-2xl overflow-hidden flex flex-col max-h-[94vh]"
        >
          {/* Top Aguayo Ribbon */}
          <div className="h-1.5 aguayo-ribbon shrink-0" />

          {/* Ethical Sponsor Header */}
          <div className="p-3.5 sm:p-4 border-b border-[#2b211a] bg-[#17110e] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Tv className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black text-stone-100 uppercase tracking-wide">
                    Patrocinio Ético Andino
                  </span>
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                    Opt-In
                  </span>
                </div>
                <p className="text-[10px] text-stone-400">
                  {contextTitle} • Recompensa: +{baseXP} XP Extra
                </p>
              </div>
            </div>

            {adFinished ? (
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition"
                aria-label="Cerrar ventana"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-400 bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-lg">
                <Volume2 className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>{secondsRemaining}s</span>
              </div>
            )}
          </div>

          {/* Simulated Video Stage Content */}
          <div className={`p-5 sm:p-6 bg-gradient-to-b ${campaign.bgGradient} space-y-4 flex-1 overflow-y-auto`}>
            {/* Banner Media Frame */}
            <div className="relative rounded-2xl bg-[#090706] border border-[#382b22] p-4 text-center overflow-hidden shadow-inner space-y-2.5">
              <div className="text-4xl animate-bounce">{campaign.emoji}</div>
              
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                {campaign.badge}
              </div>

              <h4 className="text-base sm:text-lg font-black text-stone-100 font-serif leading-tight">
                {campaign.sponsorName}
              </h4>

              <div className="text-[11px] text-amber-200/90 font-mono">
                📍 {campaign.region}
              </div>

              <p className="text-xs text-stone-300 leading-relaxed max-w-xs mx-auto">
                "{campaign.tagline}"
              </p>

              <div className="p-2 rounded-xl bg-black/40 border border-stone-800/80 text-[10.5px] text-stone-300 font-medium">
                🌱 {campaign.highlightText}
              </div>
            </div>

            {/* Playback Progress Indicator */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10.5px] font-bold">
                <span className="text-stone-400">
                  {adFinished ? '¡Anuncio completado con éxito!' : 'Verificando visualización patrocinada...'}
                </span>
                <span className="font-mono text-amber-400">{progressPercent}%</span>
              </div>
              <div className="w-full bg-[#1e1713] h-2.5 rounded-full overflow-hidden border border-[#34271f]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cultural & Ethical Impact Notice */}
            <div className="p-3 rounded-xl bg-[#140e0b]/90 border border-emerald-500/30 text-[11px] text-stone-300 flex items-start gap-2.5">
              <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-emerald-300 block mb-0.5">Impacto 100% Ético:</span>
                <p className="text-[10px] text-stone-400 leading-relaxed">
                  {campaign.culturalPraise} Sin rastreo invasivo ni venta de datos personales.
                </p>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-3.5 sm:p-4 bg-[#140f0c] border-t border-[#2b211a] flex flex-col gap-2">
            {adFinished ? (
              <button
                type="button"
                id="claim-double-xp-ad-btn"
                onClick={handleConfirmDoubleXP}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 hover:brightness-110 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-950/60 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-stone-950" />
                <span>Reclamar Doble Recompensa (+{baseXP} XP)</span>
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-3 px-4 rounded-2xl bg-[#1d1612] text-stone-500 font-bold text-xs uppercase tracking-wider border border-[#2b211a] flex items-center justify-center gap-2 cursor-not-allowed"
              >
                <span>Recompensa lista en {secondsRemaining}s...</span>
              </button>
            )}

            <div className="flex items-center justify-center gap-1.5 text-[9.5px] text-stone-500 text-center">
              <ShieldCheck className="w-3 h-3 text-amber-500" />
              <span>Monetización ética para sostener el proyecto NutriAndina Bolivia</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
