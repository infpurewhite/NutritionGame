// Haptic Feedback Engine for NutriAndina Bolivia
// Delivers immediate tactile responses on mobile and touch devices using Web Vibration API

export type HapticFeedbackType =
  | 'selection'
  | 'light'
  | 'medium'
  | 'heavy'
  | 'success'
  | 'warning'
  | 'error';

class HapticFeedbackManager {
  private enabled: boolean = true;
  private readonly storageKey = 'nutriandina_haptics_enabled';

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(this.storageKey);
        if (stored !== null) {
          this.enabled = stored === 'true';
        }
      } catch {
        this.enabled = true;
      }
    }
  }

  /**
   * Check if Vibration API is available on the current device / browser
   */
  public isSupported(): boolean {
    return typeof window !== 'undefined' && typeof navigator !== 'undefined' && 'vibrate' in navigator;
  }

  /**
   * Check if haptic feedback is currently enabled by user preference
   */
  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Toggle haptic preference on/off and persist in localStorage
   */
  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(this.storageKey, String(this.enabled));
      } catch {
        // ignore
      }
    }
    if (this.enabled) {
      this.trigger('light');
    }
    return this.enabled;
  }

  /**
   * Set explicit enabled state
   */
  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(this.storageKey, String(enabled));
      } catch {
        // ignore
      }
    }
  }

  /**
   * Trigger tactile feedback according to semantic interaction type
   */
  public trigger(type: HapticFeedbackType = 'light') {
    if (!this.enabled || !this.isSupported()) return;

    try {
      switch (type) {
        case 'selection':
          // Ultra-crisp 10ms tick for tab clicks, segment controls, card selects
          navigator.vibrate(10);
          break;

        case 'light':
          // 16ms soft tap for buttons, filters, toggles
          navigator.vibrate(16);
          break;

        case 'medium':
          // 28ms affirmative pulse for recipe step advance, stock adjust, map travel
          navigator.vibrate(28);
          break;

        case 'heavy':
          // 45ms pronounced pulse for resets, destructive or major state shifts
          navigator.vibrate(45);
          break;

        case 'success':
          // Triple ascending cadence [20ms, 30ms gap, 45ms] for badges, quiz correct, recipe completed
          navigator.vibrate([20, 30, 45]);
          break;

        case 'warning':
          // Double pulse [35ms, 40ms gap, 35ms] for low stock or non-optimal ratios
          navigator.vibrate([35, 40, 35]);
          break;

        case 'error':
          // Triple alert cadence [45ms, 50ms gap, 45ms, 50ms gap, 45ms] for wrong quiz answers
          navigator.vibrate([45, 50, 45, 50, 45]);
          break;

        default:
          navigator.vibrate(15);
      }
    } catch {
      // Graceful fallback on devices that throw or restrict vibration
    }
  }
}

export const haptics = new HapticFeedbackManager();
