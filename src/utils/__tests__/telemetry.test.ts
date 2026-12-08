import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  telemetry,
  logTelemetryEvent,
  MAX_BUFFER_SIZE,
  TELEMETRY_STORAGE_KEY,
} from '../telemetry';

describe('Telemetry Dispatch & Buffer Validation (telemetry.ts)', () => {
  beforeEach(() => {
    localStorage.clear();
    telemetry.clearHistory();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    telemetry.clearHistory();
    localStorage.clear();
  });

  it('Ring Buffer Enforcement: pushing 150 events retains only the most recent 100 entries in chronological order', () => {
    for (let i = 1; i <= 150; i++) {
      telemetry.logEvent('test_event', { sequence: i });
    }

    const history = telemetry.getHistory();
    expect(history.length).toBe(MAX_BUFFER_SIZE);
    expect(history.length).toBe(100);

    // Oldest retained event should be sequence 51
    expect(history[0].params?.sequence).toBe(51);
    // Newest retained event should be sequence 150
    expect(history[history.length - 1].params?.sequence).toBe(150);

    // Assert strictly monotonic chronological ordering
    for (let j = 0; j < history.length - 1; j++) {
      expect(history[j].params?.sequence).toBeLessThan(history[j + 1].params?.sequence);
      expect(history[j].timestamp).toBeLessThanOrEqual(history[j + 1].timestamp);
    }
  });

  it('DOM Event Dispatch: logTelemetryEvent correctly fires a CustomEvent("nutriandina:telemetry") on window containing the exact payload', () => {
    const dispatchSpy = vi.fn();
    window.addEventListener('nutriandina:telemetry', dispatchSpy as EventListener);

    logTelemetryEvent('node_cleared', {
      sectorId: 'sector_valle_chirimoya',
      superfoodId: 'chirimoya_valle',
      score: 150,
    });

    expect(dispatchSpy).toHaveBeenCalledTimes(1);

    const eventCall = dispatchSpy.mock.calls[0][0] as CustomEvent;
    expect(eventCall.type).toBe('nutriandina:telemetry');
    expect(eventCall.detail).toBeDefined();
    expect(eventCall.detail.eventName).toBe('node_cleared');
    expect(eventCall.detail.params).toEqual({
      sectorId: 'sector_valle_chirimoya',
      superfoodId: 'chirimoya_valle',
      score: 150,
    });
    expect(typeof eventCall.detail.timestamp).toBe('number');
    expect(typeof eventCall.detail.id).toBe('string');

    window.removeEventListener('nutriandina:telemetry', dispatchSpy as EventListener);
  });

  it('persists buffer updates to localStorage under TELEMETRY_STORAGE_KEY', () => {
    logTelemetryEvent('world_unlocked', { worldId: 'world_2_valles' });

    const storedRaw = localStorage.getItem(TELEMETRY_STORAGE_KEY);
    expect(storedRaw).not.toBeNull();
    const parsed = JSON.parse(storedRaw!);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBe(1);
    expect(parsed[0].eventName).toBe('world_unlocked');
    expect(parsed[0].params.worldId).toBe('world_2_valles');
  });
});
