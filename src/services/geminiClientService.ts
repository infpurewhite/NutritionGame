/**
 * NutriAndina Bolivia - Gemini Client Service
 * Lightweight client helper to interact with server-side Express API (/api/ai/evaluate-plate).
 * 
 * SECURITY DIRECTIVE:
 * Never imports or uses @google/genai or GEMINI_API_KEY in client bundle.
 * All AI evaluations are executed securely server-side.
 * Provides offline fallback with scientific evidentiary tiers when disconnected or offline.
 */

import {
  PlateEvaluationRequest,
  PlateEvaluationResponse,
  PlateEvaluationResult,
  EvidentiaryTier,
} from '../types/aiNutrition';

/**
 * Generate a rigorous, evidence-based Andean nutritional evaluation offline.
 * Adheres strictly to the same output schema and evidentiary tiers [Supported], [Inference], [Speculative].
 */
function generateOfflineFallbackEvaluation(
  request: PlateEvaluationRequest
): PlateEvaluationResponse {
  const ingredientsLower = request.ingredients.map((i) => i.toLowerCase().trim());
  const altitude = request.altitudeMeters || 3600;

  // Detect core Andean functional crops
  const hasQuinoa = ingredientsLower.some((i) => i.includes('quin') || i.includes('quinoa'));
  const hasTarwi = ingredientsLower.some((i) => i.includes('tarwi') || i.includes('chocho'));
  const hasCanahua = ingredientsLower.some((i) => i.includes('cañahua') || i.includes('kañiwa') || i.includes('canahua'));
  const hasChuno = ingredientsLower.some((i) => i.includes('chuño') || i.includes('chuno') || i.includes('tunta'));
  const hasTumbo = ingredientsLower.some((i) => i.includes('tumbo') || i.includes('maracuy') || i.includes('camu'));
  const hasYacon = ingredientsLower.some((i) => i.includes('yac') || i.includes('yacon'));

  // Calculate efficiency score (base 75 + synergy bonuses, capped at 98)
  let score = 78;
  if (hasQuinoa || hasCanahua) score += 7;
  if (hasTarwi) score += 6;
  if (hasTumbo && (hasCanahua || hasTarwi || hasQuinoa)) score += 5;
  if (hasChuno) score += 4;
  score = Math.min(score, 98);

  // Formulate synergies with strict evidentiary tiers
  const synergies: { pair: string; mechanism: string; tier: EvidentiaryTier }[] = [];

  if (hasTumbo && (hasCanahua || hasTarwi || hasQuinoa)) {
    synergies.push({
      pair: 'Tumbo (Ácido Ascórbico / Vitamina C) + Granos Andinos (Hierro No Hemo)',
      mechanism:
        'La vitamina C del tumbo mantiene el hierro vegetal en forma soluble (Fe2+) y contrarresta en parte a los fitatos, lo que mejora su absorción en esa comida.',
      tier: 'Supported',
    });
  }

  if (hasTarwi && (hasQuinoa || hasCanahua)) {
    synergies.push({
      pair: 'Tarwi (leguminosa) + Quinua/Cañahua (pseudocereal)',
      mechanism:
        'Sus proteínas se complementan: el tarwi aporta más lisina, y la quinua o la cañahua, más metionina y cisteína.',
      tier: 'Supported',
    });
  }

  if (hasChuno) {
    synergies.push({
      pair: 'Chuño (almidón) + Microbiota',
      mechanism:
        'Al congelar y secar la papa, una parte del almidón resiste la digestión y llega al colon. Falta medir cuánto queda en el plato ya cocido.',
      tier: 'Inference',
    });
  }

  if (hasYacon) {
    synergies.push({
      pair: 'Yacón (FOS) + Microbiota',
      mechanism:
        'Parte de su dulzor son fructooligosacáridos que llegan al colon y alimentan a la microbiota. También contiene azúcares simples, así que su efecto en la glucosa no es nulo.',
      tier: 'Supported',
    });
  }

  // Fallback synergy if none matched specific pairs
  if (synergies.length === 0) {
    synergies.push({
      pair: `${request.ingredients[0]} en una dieta variada`,
      mechanism:
        'No detectamos una combinación con respaldo específico. Suma una fruta con vitamina C para absorber mejor el hierro vegetal.',
      tier: 'Inference',
    });
  }

  // Safety advisories based on traditional processing
  const advisories: string[] = [];
  if (hasTarwi) {
    advisories.push(
      'El tarwi (Lupinus mutabilis) debe consumirse completamente desamargado mediante el proceso tradicional de remojo y lavado en agua corriente para eliminar alcaloides quinolizidínicos amargos.'
    );
  }
  if (hasQuinoa) {
    advisories.push(
      'Asegurar el lavado previo de la quinua en agua fría para eliminar residuos de saponinas pericárpicas que podrían causar irritación gastrointestinal leve.'
    );
  }

  const safetyAdvisory =
    advisories.length > 0
      ? advisories.join(' ')
      : 'Sin conexión no se revisan alergias, enfermedades ni medicamentos. Consulta a un profesional si tienes dudas.';

  return {
    efficiency_score: score,
    macronutrient_balance_summary: `Resumen general: ${
      hasTarwi || hasQuinoa
        ? 'aporta proteína vegetal'
        : 'aporta nutrientes variados'
    }${
      hasChuno ? ' y almidón, una parte resistente a la digestión' : ''
    }. El efecto en la glucosa depende de la porción y de la preparación.`,
    micronutrient_synergies: synergies,
    altitude_adaptation_notes: `A ${altitude} msnm conviene subir de a poco, descansar al llegar e hidratarse. No se ha demostrado que un plato mejore la oxigenación ni que evite el mal de altura.`,
    safety_advisory: safetyAdvisory,
  };
}

/**
 * Client service to evaluate an Andean functional plate via the backend Express API.
 * Gracefully falls back to evidence-based local evaluation if the network or API key is unavailable.
 */
export async function evaluatePlateWithFallback(
  request: PlateEvaluationRequest,
  timeoutMs: number = 15000
): Promise<PlateEvaluationResult> {
  // Fast path: if the browser reports offline, immediately return local evidentiary fallback
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      data: generateOfflineFallbackEvaluation(request),
      isOfflineFallback: true,
      error: 'Dispositivo sin conexión a internet (modo offline activado).',
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch('/api/ai/evaluate-plate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.error || `HTTP ${response.status} al evaluar plato con IA`;
      console.warn(`[GeminiClientService] Backend API returned ${response.status}: ${message}. Using scientific fallback.`);
      return {
        data: generateOfflineFallbackEvaluation(request),
        isOfflineFallback: true,
        error: message,
      };
    }

    const data: PlateEvaluationResponse = await response.json();
    return {
      data,
      isOfflineFallback: false,
    };
  } catch (error: any) {
    clearTimeout(timeoutId);
    const isAbort = error?.name === 'AbortError';
    const message = isAbort
      ? 'Tiempo de espera agotado al consultar el motor de IA.'
      : (error?.message || 'Error de conexión con el servidor de evaluación.');

    console.warn(`[GeminiClientService] Network error: ${message}. Using evidence-based offline evaluation.`);
    return {
      data: generateOfflineFallbackEvaluation(request),
      isOfflineFallback: true,
      error: message,
    };
  }
}

/**
 * Direct evaluation helper returning PlateEvaluationResponse directly.
 */
export async function evaluatePlate(
  request: PlateEvaluationRequest
): Promise<PlateEvaluationResponse> {
  const result = await evaluatePlateWithFallback(request);
  return result.data;
}
