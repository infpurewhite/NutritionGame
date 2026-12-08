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
  const hasMaca = ingredientsLower.some((i) => i.includes('maca'));
  const hasYacon = ingredientsLower.some((i) => i.includes('yac') || i.includes('yacon'));
  const hasChia = ingredientsLower.some((i) => i.includes('chia') || i.includes('chía'));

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
        'El ácido ascórbico del tumbo reduce el catión férrico (Fe3+) a ferroso (Fe2+) soluble en el lumen duodenal, quelando el hierro y contrarrestando la inhibición por fitatos para triplicar la absorción biodisponible.',
      tier: 'Supported',
    });
  }

  if (hasTarwi && (hasQuinoa || hasCanahua)) {
    synergies.push({
      pair: 'Tarwi (Leguminosa 45% Proteína) + Quinua/Cañahua (Pseudocereal)',
      mechanism:
        'Complementariedad proteica perfecta: el tarwi aporta lisina y arginina en altas concentraciones, mientras que la quinua y cañahua completan los aminoácidos azufrados (metionina y cisteína), logrando un PDCAAS cercano a 1.0.',
      tier: 'Supported',
    });
  }

  if (hasChuno) {
    synergies.push({
      pair: 'Chuño Tradicional (Almidón Resistente Tipo 3 Retrogradado) + Microbioma',
      mechanism:
        'El proceso ancestral de liofilización natural por heladas nocturnas e insolación diurna genera almidón retrogradado que resiste la digestión gástrica y es fermentado por Bacteroidetes en butirato y propionato, reforzando la barrera entérica.',
      tier: 'Inference',
    });
  }

  if (hasTarwi) {
    synergies.push({
      pair: 'Tarwi (L-Arginina) + Vasodilatación en Hipoxia de Altura',
      mechanism:
        'La L-arginina sirve como sustrato precursor directo para la síntesis de óxido nítrico endotelial (eNOS), favoreciendo la vasodilatación pulmonar y atenuando la resistencia vascular inducida por la hipoxia barométrica andina.',
      tier: 'Inference',
    });
  }

  if (hasMaca || hasYacon || hasChia) {
    synergies.push({
      pair: 'Tubérculos Andinos / Semillas (FOS / Glucosinolatos / Omega-3 ALA)',
      mechanism:
        'Modulación neuroendocrina y antiinflamatoria sistémica: los fructooligosacáridos promueven bifidobacterias protectoras mientras los lípidos poliinsaturados mitigan el estrés oxidativo tisular.',
      tier: 'Inference',
    });
  }

  // Fallback synergy if none matched specific pairs
  if (synergies.length === 0) {
    synergies.push({
      pair: `${request.ingredients[0]} + Matriz de Superalimentos Andinos`,
      mechanism:
        'Aporte de micronutrientes nativos (minerales quelados y fitoquímicos bioactivos) que optimizan el metabolismo celular bajo estrés físico o altitudinal.',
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
      : 'No se registran contraindicaciones agudas conocidas para los ingredientes seleccionados. Mantener hidratación adecuada en altura.';

  return {
    efficiency_score: score,
    macronutrient_balance_summary: `Distribución metabólica optimizada: ${
      hasTarwi || hasQuinoa
        ? 'Aporte proteico completo de alta biodisponibilidad y digestibilidad'
        : 'Aporte balanceado de nutrientes'
    }, con carbohidratos complejos de absorción lenta y bajo índice glucémico${
      hasChuno ? ' enriquecidos con almidón resistente' : ''
    }, ideal para sostener la curva energética sin provocar hiperglucemia reactiva.`,
    micronutrient_synergies: synergies,
    altitude_adaptation_notes: `A una altitud de ${altitude} msnm, la combinación seleccionada favorece la oxigenación eritrocitaria mediante disponibilidad de hierro y cofactores antioxidantes. Ayuda a atenuar la vasoconstricción hipóxica y sostiene la producción de ATP mitocondrial bajo menor presión barométrica de oxígeno [Inference].`,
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
