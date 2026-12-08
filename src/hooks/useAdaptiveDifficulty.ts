import { useMemo } from 'react';

export type AdaptiveTier = 'base' | 'intermediate' | 'summit';

export interface BarometricData {
  altitudeMeters: number;
  pbMmHg: number;
  inspiredPO2: number;
  o2FractionPercent: number;
}

export interface AdaptiveDifficultyState {
  tier: AdaptiveTier;
  tierName: string;
  tierSubtitle: string;
  tierDescription: string;
  minAltitude: number;
  maxAltitude: number;
  barometrics: BarometricData;
  frictionMultiplier: number;
  requiresTrivia: (nodeId: string, nodeIndex?: number, nodeAltitude?: number) => boolean;
  triviaDifficulty: 'basic' | 'intermediate' | 'advanced';
  bonusXP: number;
  accentColor: string;
}

/**
 * Calculates physiologically accurate atmospheric and inspired O2 pressure
 * based on standard barometric formula:
 * Pb(h) = 760 * (1 - 2.25577e-5 * h)^5.25588 mmHg
 * Inspired pO2 = 0.2093 * (Pb - 47) mmHg (47 mmHg is tracheal water vapor pressure at 37°C)
 */
export function calculateBarometrics(altitudeMeters: number): BarometricData {
  const h = Math.max(0, Math.min(6500, altitudeMeters));
  const pbMmHg = 760 * Math.pow(Math.max(0.01, 1 - 2.25577e-5 * h), 5.25588);
  const inspiredPO2 = Math.max(0, 0.2093 * (pbMmHg - 47));
  const seaLevelPO2 = 0.2093 * (760 - 47); // ~149.2 mmHg
  const o2FractionPercent = Math.min(
    100,
    Math.max(30, Math.round((inspiredPO2 / seaLevelPO2) * 100))
  );

  return {
    altitudeMeters: Math.round(h),
    pbMmHg: Math.round(pbMmHg),
    inspiredPO2: Math.round(inspiredPO2),
    o2FractionPercent,
  };
}

/**
 * useAdaptiveDifficulty - Orographic adaptive friction hook for NutriAndina Bolivia
 *
 * Tier 1: Nivel Base (< 1500m - Amazonía & Yungas):
 *   Onboarding cognitivo. 50% of foods unlock directly without trivia.
 *   Trivia generated is basic level (visual identification, common usage).
 *
 * Tier 2: Nivel Medio (1500m - 3000m - Valles):
 *   Dificultad intermedia. All nodes require EpistemicGatekeeper trivia
 *   focused on ancestral preparation, alkaloid washing & complementary pairings.
 *
 * Tier 3: Nivel Cumbre (> 3000m - Altiplano):
 *   Rigor biomecánico. Total lock. Complex bachillerato-level challenges
 *   on macronutrient synergy, cellular hypoxia mitigation, iron bioavailability & retrogradation.
 */
export function useAdaptiveDifficulty(currentAltitude: number): AdaptiveDifficultyState {
  return useMemo(() => {
    const barometrics = calculateBarometrics(currentAltitude);
    const altitude = currentAltitude;

    if (altitude < 1500) {
      // NIVEL BASE: Amazonía / Yungas (< 1500m)
      return {
        tier: 'base',
        tierName: 'Nivel Base: Selva & Yungas',
        tierSubtitle: 'Onboarding Cognitivo (< 1.500m)',
        tierDescription:
          'El 50% de los superalimentos se descubren mediante interacción directa libre. Las trivias son de reconocimiento sensorial y usos cotidianos.',
        minAltitude: 140,
        maxAltitude: 1499,
        barometrics,
        frictionMultiplier: 1.0,
        // 50% direct unlock: deterministic check based on index or hash
        requiresTrivia: (nodeId: string, nodeIndex: number = 0) => {
          // Even indices are direct unlock (50% free onboarding discovery)
          // Odd indices require basic trivia
          const charCodeSum = nodeId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
          return (charCodeSum + nodeIndex) % 2 === 1;
        },
        triviaDifficulty: 'basic',
        bonusXP: 80,
        accentColor: '#10b981', // Emerald
      };
    } else if (altitude <= 3000) {
      // NIVEL MEDIO: Valles Interandinos (1500m a 3000m)
      return {
        tier: 'intermediate',
        tierName: 'Nivel Medio: Valles Fértiles',
        tierSubtitle: 'Dificultad Intermedia (1.500m – 3.000m)',
        tierDescription:
          'Todos los nodos requieren superar la trivia del Guardián Epistémico, enfocada en técnicas de preparación ancestral y complementación básica.',
        minAltitude: 1500,
        maxAltitude: 3000,
        barometrics,
        frictionMultiplier: 1.5,
        // 100% require trivia
        requiresTrivia: () => true,
        triviaDifficulty: 'intermediate',
        bonusXP: 120,
        accentColor: '#f59e0b', // Amber
      };
    } else {
      // NIVEL CUMBRE: Altiplano & Puna (> 3000m)
      return {
        tier: 'summit',
        tierName: 'Nivel Cumbre: Altiplano Sagrado',
        tierSubtitle: 'Rigor Biomecánico (> 3.000m)',
        tierDescription:
          'Bloqueo total. Preguntas complejas de nivel bachiller sobre sinergia de macronutrientes, mitigación de hipoxia celular y liofilización.',
        minAltitude: 3001,
        maxAltitude: 4500,
        barometrics,
        frictionMultiplier: 2.0,
        // 100% require advanced epistemic trivia
        requiresTrivia: () => true,
        triviaDifficulty: 'advanced',
        bonusXP: 160,
        accentColor: '#e11d48', // Rose/Crimson
      };
    }
  }, [currentAltitude]);
}

export default useAdaptiveDifficulty;
