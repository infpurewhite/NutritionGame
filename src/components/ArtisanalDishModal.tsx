import React, { useState } from 'react';
import {
  X,
  Heart,
  Copy,
  Check,
  UtensilsCrossed,
  Sparkles,
  Mountain,
  Clock,
  Flame,
  Users,
  Award,
  BookOpen,
  ChefHat,
  Share2,
} from 'lucide-react';
import { AndeanRecipe } from '../types/nutrition';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanAvatarBadge } from './AndeanAvatarBadge';

interface ArtisanalDishModalProps {
  recipe: AndeanRecipe | null;
  isOpen: boolean;
  onClose: () => void;
  onLike: (id: string) => void;
  onCopyCode: (recipe: AndeanRecipe) => void;
  isCopied: boolean;
  onCookRecipe?: ((recipeId?: string) => void) | undefined;
  onOpenStepByStep?: ((recipe: AndeanRecipe) => void) | undefined;
}

export const ArtisanalDishModal: React.FC<ArtisanalDishModalProps> = ({
  recipe,
  isOpen,
  onClose,
  onLike,
  onCopyCode,
  isCopied,
  onCookRecipe,
  onOpenStepByStep,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLikedLocally, setIsLikedLocally] = useState(false);

  if (!isOpen || !recipe) return null;

  const handleLike = () => {
    setIsLikedLocally(true);
    onLike(recipe.id);
  };

  const defaultElements = [
    '🏺 Cazuela tradicional de barro cocido vidriado de Tarata (Cochabamba)',
    '🧵 Manta de aguayo tejida en telar tradicional con tintes naturales',
    '🪵 Cuchara tallada a mano en madera nativa de aliso andino',
    '🍃 Ramita fresca de muña aromática recolectada en las alturas',
  ];

  const artisanalItems = recipe.artisanalElements && recipe.artisanalElements.length > 0
    ? recipe.artisanalElements
    : defaultElements;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-[#171412] border border-amber-600/40 shadow-2xl text-stone-100 max-h-[92vh] overflow-y-auto my-auto text-left"
        onClick={(e) => e.stopPropagation()}
        id="artisanal-dish-modal"
      >
        {/* Top Aguayo Ribbon */}
        <div className="sticky top-0 left-0 right-0 h-1.5 aguayo-ribbon z-30" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 text-stone-300 hover:text-white bg-black/70 hover:bg-black/90 backdrop-blur-md rounded-full border border-white/10 transition"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Visual of the Finished Dish */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-stone-900 overflow-hidden">
          {!imageError && recipe.imageUrl ? (
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#291e17] via-[#1c1511] to-stone-950 p-8 text-center">
              <ChefHat className="w-12 h-12 text-amber-500 mb-2" />
              <h3 className="text-xl font-bold text-amber-300 font-serif">{recipe.title}</h3>
              <p className="text-xs text-stone-400 mt-1">Plato terminado con vajilla artesanal boliviana</p>
            </div>
          )}

          {/* Vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171412] via-transparent to-black/40 pointer-events-none" />

          {/* Floating Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap z-20">
            <span className="text-xs font-bold text-amber-200 bg-black/80 backdrop-blur-md border border-amber-500/50 px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
              <Mountain className="w-3.5 h-3.5 text-amber-400" />
              <span>{recipe.departmentOrigin}</span>
            </span>
            <span className="text-xs font-bold text-rose-200 bg-rose-950/90 backdrop-blur-md border border-rose-500/50 px-3 py-1 rounded-full shadow-lg">
              {recipe.difficulty}
            </span>
            <span className="text-xs font-medium text-stone-300 bg-black/80 backdrop-blur-md border border-stone-700 px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{recipe.prepTimeMinutes} min</span>
            </span>
          </div>

          {/* Title on Hero bottom */}
          <div className="absolute bottom-4 left-5 right-5 z-20">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-serif drop-shadow-md">
              {recipe.title}
            </h2>
            {recipe.nativeTitle && (
              <p className="text-sm sm:text-base text-amber-300 font-serif italic drop-shadow">
                «{recipe.nativeTitle}»
              </p>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Creator and Community Attribution */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#1f1915] border border-[#382d25]">
            <div className="flex items-center gap-3">
              <AndeanAvatarBadge avatarId={recipe.authorAvatarId} size="md" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-400 font-medium">Receta Colaborativa de:</span>
                  <strong className="text-sm text-stone-200 font-bold">{recipe.authorName}</strong>
                </div>
                <span className="text-xs text-amber-400/90">
                  {recipe.authorRegion || recipe.departmentOrigin} • Publicada {recipe.publishedAt || 'recientemente'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={handleLike}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#281f19] hover:bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-bold transition shadow-sm"
              >
                <Heart className={`w-4 h-4 text-rose-500 ${isLikedLocally ? 'fill-rose-500' : ''}`} />
                <span>{recipe.likesCount || 1} K'intus</span>
              </button>

              <button
                onClick={() => onCopyCode(recipe)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2a221c] hover:bg-[#342b23] border border-[#44372e] text-stone-200 text-xs font-semibold transition"
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-stone-400" />
                    <span>Copiar Código</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-500" />
              <span>Memoria & Descripción del Plato</span>
            </h4>
            <p className="text-sm text-stone-300 leading-relaxed">
              {recipe.description}
            </p>
            {recipe.culturalHistory && (
              <p className="text-xs text-stone-400 italic bg-[#15120f] p-3 rounded-xl border border-stone-800">
                "{recipe.culturalHistory}"
              </p>
            )}
          </div>

          {/* SECTION: ELEMENTOS ARTESANALES BOLIVIANOS (THE CORE HIGHLIGHT) */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-[#221a14] via-[#1a1410] to-[#251d16] border border-amber-500/50 shadow-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 aguayo-ribbon" />
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm sm:text-base font-bold text-amber-300 font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Elementos Artesanales del Emplatado Boliviano</span>
              </h4>
              <span className="text-[10px] font-bold text-amber-200 bg-amber-950/80 border border-amber-600/50 px-2.5 py-0.5 rounded-full">
                Herencia Cultural
              </span>
            </div>
            <p className="text-xs text-stone-300">
              Esta preparación no sólo nutre el cuerpo: celebra la identidad alfarera, textil y lítica de los pueblos de Bolivia mediante vajilla y utensilios tradicionales.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {artisanalItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-[#14100d] border border-amber-900/40 text-xs text-stone-200 flex items-start gap-2.5 hover:border-amber-500/40 transition shadow-sm"
                >
                  <span className="p-1.5 rounded-xl bg-amber-950/60 border border-amber-800/40 text-amber-400 shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <div className="leading-relaxed">
                    <span className="font-medium text-stone-200">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Colectivo y Alianzas */}
          {recipe.collaborators && recipe.collaborators.length > 0 && (
            <div className="p-4 rounded-2xl bg-[#181310] border border-stone-800 space-y-2">
              <h4 className="text-xs font-bold text-stone-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Users className="w-4 h-4 text-amber-500" />
                <span>Colectivos y Comunidades Colaboradoras</span>
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {recipe.collaborators.map((colab, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-stone-300 bg-[#241c17] border border-amber-900/40 px-3 py-1.5 rounded-xl font-medium"
                  >
                    🤝 {colab}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sinergia Genética y de Altura */}
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
              <Flame className="w-4 h-4 text-emerald-400" />
              <span>Sinergia Nutricional y Biológica en Altura</span>
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              {recipe.geneticBenefitsSummary}
            </p>
          </div>

          {/* Ingredientes Requeridos */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Superalimentos e Ingredientes Nativos</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {recipe.requiredIngredients.map((req, idx) => {
                const superfood = BOLIVIAN_SUPERFOODS.find((s) => s.id === req.ingredientId);
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-[#1d1713] border border-[#342921] flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{superfood?.imageEmoji || '🌱'}</span>
                      <div>
                        <span className="font-semibold text-stone-200 block">
                          {superfood?.name || req.ingredientId}
                        </span>
                        <span className="text-[10px] text-amber-400/90">
                          {superfood?.category || 'Superalimento'}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-stone-300 text-xs bg-black/40 px-2 py-0.5 rounded-lg border border-stone-800">
                      {req.amountGrams}g
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pasos de Preparación Ancestral */}
          {recipe.steps && recipe.steps.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                <ChefHat className="w-4 h-4 text-amber-500" />
                <span>Técnicas Culinarias Ancestrales</span>
              </h4>
              <div className="space-y-2">
                {recipe.steps.map((step) => (
                  <div
                    key={step.order}
                    className="p-3.5 rounded-2xl bg-[#191411] border border-stone-800/80 space-y-1.5 text-xs text-left"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-amber-400 font-serif">
                        Paso {step.order}: {step.technique.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-stone-500">
                        {step.durationSeconds} seg
                      </span>
                    </div>
                    <p className="text-stone-300 leading-relaxed">
                      {step.actionText}
                    </p>
                    {step.tipAndino && (
                      <p className="text-[11px] text-amber-400/90 italic pt-0.5">
                        💡 Sabiduría Andina: {step.tipAndino}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#2e2621] flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#241c17] hover:bg-[#30251e] border border-stone-700 text-stone-300 text-xs font-bold transition"
            >
              Cerrar Vista
            </button>

            <div className="w-full sm:w-auto flex items-center gap-2 flex-wrap">
              {onOpenStepByStep && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenStepByStep(recipe);
                  }}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-md border border-amber-400/40"
                  title="Ver guías visuales animadas de manipulación de ingredientes"
                >
                  <BookOpen className="w-4 h-4 text-amber-200" />
                  <span>Ver paso a paso</span>
                </button>
              )}

              <button
                onClick={() => onCopyCode(recipe)}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#221a15] hover:bg-[#2c221b] border border-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Código Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-stone-400" />
                    <span>Copiar Código</span>
                  </>
                )}
              </button>

              {onCookRecipe && (
                <button
                  onClick={() => {
                    onClose();
                    onCookRecipe(recipe.id);
                  }}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-rose-950/40 border border-rose-500/40"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Preparar en Cocina Interactiva</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
