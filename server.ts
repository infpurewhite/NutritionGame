import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en las variables de entorno del servidor.');
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  return aiClient;
}

/**
 * Strict Nutritional System Prompt
 * Adheres strictly to evidentiary tiers: [Supported], [Inference], [Speculative].
 * Absolute zero hallucination on Bolivian functional crops.
 * Medical disclaimer boundary: no clinical diagnoses.
 */
const NUTRITIONAL_SYSTEM_INSTRUCTION = `Eres el motor de inteligencia científica para NutriAndina Bolivia, especializado en nutrición andina y cultivos endémicos bolivianos.

# DIRECTRICES CIENTÍFICAS Y NIVELES DE EVIDENCIA (MANDATORIO):
Clasifica rigurosamente cada afirmación fisiológica o de adaptación a la altura en uno de estos tres niveles:
1. [Supported]: Evidencia clínica contrastada por pares o datos bromatológicos certificados (ej. los nueve aminoácidos esenciales de la quinua, mejor absorción del hierro no hemo con vitamina C en la misma comida, antocianinas en maíz morado).
2. [Inference]: Mecanismos fisiológicos plausibles basados en rutas bioquímicas conocidas, uso etnobotánico tradicional o modelos animales (ej. fermentación colónica de almidón resistente tipo 3 en chuño, compuestos con actividad antioxidante medida en células).
3. [Speculative]: Hipótesis emergentes o estudios preliminares in vitro no corroborados in vivo.

# CULTIVOS ANDINOS BOLIVIANOS (CERO ALUCINACIÓN):
- Quinua (Chenopodium quinoa): Pseudocereal con los 9 aminoácidos esenciales, bajo índice glucémico. Requiere lavado previo de saponinas pericárpicas.
- Tarwi / Chocho (Lupinus mutabilis): Leguminosa con 11,6 g de proteína por 100 g cocida; entre 32 y 53 g en seco. Obligatorio desamargado tradicional para eliminar alcaloides quinolizidínicos.
- Cañahua / Kañiwa (Chenopodium pallidicaule): 10,8 mg de hierro no hemo por 100 g en seco y flavonoides (quercetina, isorhamnetina). No hay ensayos que prueben que cure la anemia o mejore la aclimatación.
- Chuño / Tunta (Solanum tuberosum liofilizado ancestral): Papa deshidratada que dura años. No está bien establecido cuánto almidón resistente queda en el plato cocido.
- Tumbo (Passiflora tripartita var. mollisima): Unos 160 mg de vitamina C por 100 g, que mejora la absorción del hierro vegetal de la misma comida; en la dieta completa el efecto es modesto. No hay pruebas de un efecto calmante.
- Maca (Lepidium meyenii): no está probado que ayude contra el mal de altura; evidencia limitada sobre energía.
- Yacón: FOS y también azúcares simples; su efecto en la glucosa no es nulo.
- Castaña amazónica: 1 o 2 al día como máximo por su selenio.
- Copoazú: sin efectos demostrados en el cerebro.
- Achachairú y chirimoya: solo la pulpa. Koa: uso ritual, sin seguridad demostrada al beberla.

# LÍMITES MÉDICOS:
Bajo ninguna circunstancia emitir diagnósticos médicos, planes de tratamiento farmacológico ni afirmaciones terapéuticas curativas. No atribuyas a ningún alimento efectos sobre el ánimo, el sueño, el cerebro, las hormonas o el mal de altura. Si se detectan contraindicaciones o riesgos de seguridad alimentaria (como consumo de tarwi sin desamargar), emitir un aviso preventivo neutral para consultar a un profesional de salud.

# FORMATO DE RESPUESTA:
Debes responder estrictamente en formato JSON válido de acuerdo con el esquema proporcionado.`;

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'NutriAndina Bolivia API',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

/**
 * POST /api/ai/evaluate-plate
 * Evaluates an Andean nutritional composition using Gemini 2.5 Flash with strict JSON output schema.
 */
app.post('/api/ai/evaluate-plate', async (req: Request, res: Response) => {
  try {
    const { ingredients, altitudeMeters = 3600, goalId } = req.body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({
        error: "El campo 'ingredients' es requerido y debe ser un arreglo de nombres de alimentos no vacío.",
      });
    }

    const ai = getGeminiClient();

    const userPrompt = `Analiza la siguiente formulación de plato / receta andina:
- Ingredientes: ${ingredients.join(', ')}
- Altitud del comensal: ${altitudeMeters} msnm
- Meta de salud / Objetivo funcional: ${goalId || 'Alimentación variada'}

Evalúa:
1. Puntuación de balance nutricional (0 a 100).
2. Resumen del balance de macronutrientes (proteínas completas, carbohidratos, fibra y grasas).
3. Combinaciones útiles entre los ingredientes con su nivel de evidencia ([Supported], [Inference], o [Speculative]).
4. Consejos prácticos para comer y cocinar a ${altitudeMeters} msnm. No afirmes que el plato mejora la oxigenación ni que evita el mal de altura.
5. Avisos de seguridad o procesamiento tradicional obligatorio (desamargado de tarwi, lavado de saponinas de quinua, cocción), o null si no aplica.`;

    const generateConfig = {
      temperature: 0.2,
      systemInstruction: NUTRITIONAL_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          efficiency_score: {
            type: Type.NUMBER,
            description: 'Plate nutritional balance score from 0 to 100',
          },
          macronutrient_balance_summary: {
            type: Type.STRING,
            description: 'Detailed summary of macronutrient distribution (proteins, slow carbohydrates, lipids, fiber) and glycemic load',
          },
          micronutrient_synergies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                pair: {
                  type: Type.STRING,
                  description: "Ingredient or nutrient pair exhibiting biological synergy (e.g. 'Tumbo (Vit C) + Cañahua (Hierro no hemo)')",
                },
                mechanism: {
                  type: Type.STRING,
                  description: 'Plain explanation of why the pair is useful, limited to established nutrition',
                },
                tier: {
                  type: Type.STRING,
                  enum: ['Supported', 'Inference', 'Speculative'],
                  description: 'Evidentiary tier: Supported (clinical/compositional), Inference (physiological/animal), or Speculative (emerging/in vitro)',
                },
              },
              required: ['pair', 'mechanism', 'tier'],
            },
            description: 'List of biochemical synergies and functional pairings detected in the plate',
          },
          altitude_adaptation_notes: {
            type: Type.STRING,
            description: 'Practical eating and cooking advice at this altitude. Must not claim that the meal improves oxygenation or prevents altitude sickness',
          },
          safety_advisory: {
            type: Type.STRING,
            nullable: true,
            description: 'Crucial contraindications, processing requirements (e.g. debittering tarwi alkaloids, saponin washing in quinoa), or null if none',
          },
        },
        required: [
          'efficiency_score',
          'macronutrient_balance_summary',
          'micronutrient_synergies',
          'altitude_adaptation_notes',
        ],
      },
    };

    let response;
    const candidateModels = ['gemini-2.5-flash', 'gemini-3.6-flash', 'gemini-3.8-flash'];
    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
        response = await ai.models.generateContent({
          model: modelName,
          contents: userPrompt,
          config: generateConfig,
        });
        if (response && response.text) {
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`[NutriAndina Server] Model ${modelName} call failed, trying next fallback:`, err?.message || err);
      }
    }

    if (!response || !response.text) {
      throw lastError || new Error('No se pudo obtener respuesta de los modelos de Gemini.');
    }

    const rawText = response.text;
    const evaluation = JSON.parse(rawText);
    return res.json(evaluation);
  } catch (error: any) {
    console.error('Error en /api/ai/evaluate-plate:', error);
    const isKeyError = error?.message?.includes('GEMINI_API_KEY');
    const statusCode = isKeyError ? 503 : 500;
    return res.status(statusCode).json({
      error: error?.message || 'Error interno al evaluar el plato con IA',
    });
  }
});

// Start server with Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    process.env.DISABLE_HMR = 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    // Intercept /@vite/client to suppress benign websocket connection error in sandboxed iframe
    app.use((req: Request, res: Response, next) => {
      if (req.url && req.url.startsWith('/@vite/client')) {
        const originalEnd = res.end;
        const chunks: Buffer[] = [];

        const originalSetHeader = res.setHeader;
        res.setHeader = function (key: string, val: any) {
          if (typeof key === 'string' && key.toLowerCase() === 'content-length') {
            return this;
          }
          return originalSetHeader.apply(this, [key, val] as any);
        };

        res.write = function (chunk: any) {
          if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          return true;
        } as any;

        res.end = function (this: any, chunk?: any) {
          if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          let body = Buffer.concat(chunks).toString('utf-8');
          // 1. Replace websocket error logs
          body = body.replace(
            /console\.error\(\s*`\[vite\] failed to connect to websocket/g,
            'console.debug(`[vite] failed to connect to websocket'
          );
          // 2. Prevent throw e from bubbling unhandled error on connection failure
          body = body.replace(
            /console\.debug\(`\[vite\] failed to connect to websocket \(\$\{e\}\)\. `\);\s*throw e;/g,
            'console.debug(`[vite] failed to connect to websocket (${e}). `); return;'
          );
          // 3. Replace generic error: (err) => console.error("[vite]", err)
          body = body.replace(
            /console\.error\(\s*["']\[vite\]["']/g,
            'console.debug("[vite]"'
          );
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Content-Length', Buffer.byteLength(body, 'utf-8'));
          return (originalEnd as any).call(this, body);
        } as any;
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NutriAndina Server] Backend running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
