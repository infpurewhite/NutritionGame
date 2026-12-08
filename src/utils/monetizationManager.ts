/**
 * Unified Monetization Manager for NutriAndina Bolivia
 * Supports Google AdSense for Games / H5 Games Ads / AdMob WebViews and provides
 * resilient fallback handling, timeout protection (5000ms), and strict cooldown rate limiting.
 */

import { logTelemetryEvent } from './telemetry';

export type RewardedPlacement = 'double_harvest' | 'extra_xp';
export type InterstitialPlacement = 'world_transition';

export interface RewardedAdResult {
  success: boolean;
  rewarded: boolean;
}

export const INTERSTITIAL_COOLDOWN_MS = 300_000; // 5 minutes
export const AD_TIMEOUT_MS = 5_000; // 5 seconds threshold
const LAST_INTERSTITIAL_KEY = 'nutriandina_last_interstitial_timestamp';

export class MonetizationManager {
  private lastInterstitialTimestamp: number = 0;
  private isAdInProgress: boolean = false;

  constructor() {
    this.hydrateTimestamp();
  }

  public resetForTesting(): void {
    this.lastInterstitialTimestamp = 0;
    this.isAdInProgress = false;
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(LAST_INTERSTITIAL_KEY);
      } catch {
        // ignore
      }
    }
  }

  private hydrateTimestamp(): void {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(LAST_INTERSTITIAL_KEY);
      if (stored) {
        const val = parseInt(stored, 10);
        if (!isNaN(val) && val > 0) {
          this.lastInterstitialTimestamp = val;
        }
      }
    } catch {
      this.lastInterstitialTimestamp = 0;
    }
  }

  private updateInterstitialTimestamp(): void {
    const now = Date.now();
    this.lastInterstitialTimestamp = now;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LAST_INTERSTITIAL_KEY, now.toString());
      } catch {
        // Safe fallback
      }
    }
  }

  public canShowInterstitial(): boolean {
    const elapsed = Date.now() - this.lastInterstitialTimestamp;
    return elapsed >= INTERSTITIAL_COOLDOWN_MS;
  }

  public getRemainingInterstitialCooldown(): number {
    const elapsed = Date.now() - this.lastInterstitialTimestamp;
    return Math.max(0, INTERSTITIAL_COOLDOWN_MS - elapsed);
  }

  /**
   * Shows an interstitial ad if cooldown has elapsed.
   * Resolves gracefully on timeout, adblock, or failure.
   */
  public async showInterstitialAd(placement: InterstitialPlacement = 'world_transition'): Promise<void> {
    if (!this.canShowInterstitial()) {
      return;
    }

    if (this.isAdInProgress) {
      return;
    }

    this.isAdInProgress = true;

    try {
      await Promise.race([
        this.executeInterstitialBridge(placement),
        new Promise<void>((resolve) => setTimeout(resolve, AD_TIMEOUT_MS)),
      ]);

      this.updateInterstitialTimestamp();
      logTelemetryEvent('ad_interstitial_shown', { placement });
    } catch {
      // Graceful silence on adblock/network failure
    } finally {
      this.isAdInProgress = false;
    }
  }

  /**
   * Shows a rewarded ad. Returns { success, rewarded }.
   * Resolves gracefully on adblock, timeout, or user dismissal.
   */
  public async showRewardedAd(
    placement: RewardedPlacement,
    params?: Record<string, any>
  ): Promise<RewardedAdResult> {
    if (this.isAdInProgress) {
      return { success: false, rewarded: false };
    }

    this.isAdInProgress = true;

    try {
      const result = await Promise.race([
        this.executeRewardedBridge(placement),
        new Promise<RewardedAdResult>((resolve) =>
          setTimeout(() => resolve({ success: false, rewarded: false }), AD_TIMEOUT_MS)
        ),
      ]);

      if (result.rewarded) {
        logTelemetryEvent('ad_reward_claimed', { placement, ...params });
      }

      return result;
    } catch {
      return { success: false, rewarded: false };
    } finally {
      this.isAdInProgress = false;
    }
  }

  /**
   * Bridge integration for H5 / AdSense for Games / AdMob WebView
   */
  private executeInterstitialBridge(placement: InterstitialPlacement): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined') {
        resolve();
        return;
      }

      const win = window as any;

      // 1. Google H5 Games Ads / adBreak
      if (typeof win.adBreak === 'function') {
        win.adBreak({
          type: 'next',
          name: placement,
          beforeAd: () => {},
          afterAd: () => resolve(),
          adBreakDone: () => resolve(),
        });
        return;
      }

      // 2. React Native / AdMob WebView bridge
      if (win.ReactNativeWebView) {
        try {
          win.ReactNativeWebView.postMessage(
            JSON.stringify({ type: 'SHOW_INTERSTITIAL', placement })
          );
        } catch {
          // ignore
        }
      }

      // Fallback: fast resolve
      setTimeout(() => resolve(), 300);
    });
  }

  private executeRewardedBridge(placement: RewardedPlacement): Promise<RewardedAdResult> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined') {
        resolve({ success: true, rewarded: true });
        return;
      }

      const win = window as any;

      // 1. Google H5 Games Ads / adBreak
      if (typeof win.adBreak === 'function') {
        win.adBreak({
          type: 'reward',
          name: placement,
          beforeAd: () => {},
          afterAd: () => {},
          adDismissed: () => resolve({ success: true, rewarded: false }),
          adViewed: () => resolve({ success: true, rewarded: true }),
          adBreakDone: (placementInfo: any) => {
            if (placementInfo?.breakStatus === 'viewed') {
              resolve({ success: true, rewarded: true });
            } else {
              resolve({ success: false, rewarded: false });
            }
          },
        });
        return;
      }

      // 2. Standalone Web simulation modal with quick visual progress
      this.renderWebRewardedModal(placement, resolve);
    });
  }

  private renderWebRewardedModal(
    placement: RewardedPlacement,
    callback: (result: RewardedAdResult) => void
  ): void {
    if (typeof document === 'undefined') {
      callback({ success: true, rewarded: true });
      return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'andean-rewarded-ad-modal';
    overlay.className =
      'fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 font-sans select-none';

    overlay.innerHTML = `
      <div class="relative w-full max-w-sm rounded-3xl bg-stone-900 border-2 border-amber-500/60 p-6 text-stone-100 shadow-[0_0_35px_rgba(245,158,11,0.3)] text-center animate-in fade-in zoom-in-95 duration-200">
        <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-3xl">
          🌾✨
        </div>
        <h4 class="text-base font-black text-amber-300 mb-1">
          Doble Cosecha Andina
        </h4>
        <p class="text-xs text-stone-300 mb-4 leading-relaxed">
          Nutriendo la biodiversidad boliviana... Obteniendo patrocinio ancestral para duplicar tu botín a 400g.
        </p>

        <div class="w-full h-2 rounded-full bg-stone-800 overflow-hidden mb-4 border border-stone-700">
          <div id="reward-progress-bar" class="h-full bg-gradient-to-r from-amber-500 to-yellow-400 w-0 transition-all duration-100 ease-linear"></div>
        </div>

        <div class="text-[11px] font-mono text-amber-400/80 mb-3" id="reward-timer-text">
          Recompensa lista en <span id="reward-seconds-left">2</span>s...
        </div>

        <button id="reward-close-btn" class="w-full py-2.5 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-400 text-xs font-bold transition active:scale-95 cursor-pointer">
          Cancelar
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    const progressBar = overlay.querySelector('#reward-progress-bar') as HTMLDivElement | null;
    const secondsLeftText = overlay.querySelector('#reward-seconds-left');
    const closeBtn = overlay.querySelector('#reward-close-btn');

    let seconds = 2;
    let progress = 0;
    const startTime = Date.now();
    const duration = 2000;

    let isCleanedUp = false;
    const cleanup = () => {
      if (isCleanedUp) return;
      isCleanedUp = true;
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
    };

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        cleanup();
        callback({ success: true, rewarded: false });
      });
    }

    const interval = setInterval(() => {
      if (isCleanedUp) {
        clearInterval(interval);
        return;
      }

      const elapsed = Date.now() - startTime;
      progress = Math.min(100, (elapsed / duration) * 100);

      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      const remainingSecs = Math.max(0, Math.ceil((duration - elapsed) / 1000));
      if (secondsLeftText) {
        secondsLeftText.textContent = remainingSecs.toString();
      }

      if (elapsed >= duration) {
        clearInterval(interval);
        setTimeout(() => {
          cleanup();
          callback({ success: true, rewarded: true });
        }, 150);
      }
    }, 50);
  }
}

export const monetizationManager = new MonetizationManager();
