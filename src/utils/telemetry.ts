/**
 * Telemetry and Gameplay Analytics for NutriAndina Bolivia
 * Stores events in a circular in-memory buffer, dispatches custom DOM events for devtools,
 * and maintains resilient local storage persistence for developer inspection.
 */

export interface TelemetryEvent {
  id: string;
  eventName: string;
  params?: Record<string, any> | undefined;
  timestamp: number;
}

export const MAX_BUFFER_SIZE = 100;
export const TELEMETRY_STORAGE_KEY = 'nutriandina_telemetry_events_v1';

export class TelemetryManager {
  private buffer: TelemetryEvent[] = [];

  constructor() {
    this.hydrateFromStorage();
  }

  private hydrateFromStorage() {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(TELEMETRY_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          this.buffer = parsed.slice(-MAX_BUFFER_SIZE);
        }
      }
    } catch {
      // In-memory fallback
      this.buffer = [];
    }
  }

  private persist() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(this.buffer));
    } catch {
      // Ignore quota errors
    }
  }

  public logEvent(eventName: string, params?: Record<string, any>): void {
    const event: TelemetryEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      eventName,
      params: params ? { ...params } : undefined,
      timestamp: Date.now(),
    };

    this.buffer.push(event);
    if (this.buffer.length > MAX_BUFFER_SIZE) {
      this.buffer.shift();
    }

    this.persist();

    // Dispatch DOM event for developer tooling / debug listeners
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(
          new CustomEvent('nutriandina:telemetry', {
            detail: event,
          })
        );
      } catch {
        // Safe fallback
      }
    }
  }

  public getHistory(): TelemetryEvent[] {
    return [...this.buffer];
  }

  public clearHistory(): void {
    this.buffer = [];
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(TELEMETRY_STORAGE_KEY);
      } catch {
        // Safe fallback
      }
    }
  }
}

export const telemetry = new TelemetryManager();

export const logTelemetryEvent = (
  eventName: string,
  params?: Record<string, any>
): void => {
  telemetry.logEvent(eventName, params);
};
