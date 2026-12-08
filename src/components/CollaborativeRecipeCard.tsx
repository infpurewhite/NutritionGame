import React, { useState } from 'react';
import {
  Heart,
  Copy,
  Check,
  ChefHat,
  Eye,
  Sparkles,
  Mountain,
  Clock,
  Flame,
  Users,
  UtensilsCrossed,
  BookOpen,
} from 'lucide-react';
import { AndeanRecipe } from '../types/nutrition';
import { AndeanAvatarBadge } from './AndeanAvatarBadge';

interface CollaborativeRecipeCardProps {
  recipe: AndeanRecipe;
  onLike: (id: string) => void;
  onCopyCode: (recipe: AndeanRecipe) => void;
  isCopied: boolean;
  onOpenDetails: (recipe: AndeanRecipe) => void;
  onOpenStepByStep?: ((recipe: AndeanRecipe) => void) | undefined;
  onCookRecipe?: ((recipeId?: string) => void) | undefined;
  viewMode?: 'visual' | 'compact' | undefined;
}

export const CollaborativeRecipeCard: React.FC<CollaborativeRecipeCardProps> = ({
  recipe,
  onLike,
  onCopyCode,
  isCopied,
  onOpenDetails,
  onOpenStepByStep,
  onCookRecipe,
  viewMode = 'visual',
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLikedLocally, setIsLikedLocally] = useState(false);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLikedLocally(true);
    onLike(recipe.id);
  };

  const defaultElements = [
    '🏺 Cazuela tradicional de barro cocido',
    '🧵 Manta de aguayo tejida en telar',
    '🪵 Cuchara tallada en madera nativa',
  ];

  const artisanalItems = recipe.artisanalElements && recipe.artisanalElements.length > 0
    ? recipe.artisanalElements
    : defaultElements;

  if (viewMode === 'compact') {
    return (
      <div className="rounded-2xl bg-[#171412] border border-[#2e2621] hover:border-rose-500/40 p-4 transition shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
        <div className="absolute top-0 left-0 right-0 h-1 aguayo-ribbon-subtle" />
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-900 shrink-0 border border-stone-800 relative">
            {!imageError && recipe.imageUrl ? (
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-950 to-stone-950 text-amber-500">
                <ChefHat className="w-6 h-6" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] font-bold text-amber-300 bg-amber-950/60 border border-amber-800/40 px-2 py-0.5 rounded">
                {recipe.departmentOrigin}
              </span>
              <span className="text-[10px] text-stone-400">
                Por: <strong className="text-stone-300">{recipe.authorName}</strong>
              </span>
            </div>
            <h4 className="text-sm font-bold text-stone-100 font-serif line-clamp-1">
              {recipe.title}
            </h4>
            <p className="text-[11px] text-stone-400 line-clamp-1">
              {recipe.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center flex-wrap">
          <button
            onClick={() => (onOpenStepByStep ? onOpenStepByStep(recipe) : onOpenDetails(recipe))}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-700/40 to-amber-600/30 hover:from-amber-700/60 hover:to-amber-600/50 border border-amber-500/50 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition active:scale-95 shadow-sm"
            title="Ver guía animada de manipulación paso a paso"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Ver paso a paso</span>
          </button>
          <button
            onClick={() => onOpenDetails(recipe)}
            className="px-3 py-1.5 rounded-xl bg-[#221c18] hover:bg-[#2c241f] border border-[#38302b] text-stone-200 text-xs font-medium flex items-center gap-1.5 transition"
          >
            <Eye className="w-3.5 h-3.5 text-stone-400" />
            <span>Ver Ficha</span>
          </button>
          {onCookRecipe && (
            <button
              onClick={() => onCookRecipe(recipe.id)}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Cocinar</span>
            </button>
          )}
          <button
            onClick={handleLikeClick}
            className="p-1.5 rounded-xl bg-[#1f1915] border border-[#38302b] text-rose-400 hover:bg-rose-950/40 transition flex items-center gap-1 text-xs"
          >
            <Heart className={`w-3.5 h-3.5 ${isLikedLocally ? 'fill-rose-500' : ''}`} />
            <span>{recipe.likesCount || 1}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group rounded-3xl bg-[#171412] border border-[#2e2621] hover:border-amber-500/50 shadow-xl hover:shadow-2xl hover:shadow-rose-950/30 transition-all duration-300 text-left flex flex-col justify-between overflow-hidden relative"
      id={`colab-recipe-card-${recipe.id}`}
    >
      {/* Authentic Aguayo Top Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon z-20" />

      {/* Hero Visual: Finished Dish with Bolivian Artisanal Decor */}
      <div className="relative w-full aspect-[16/10] bg-stone-900 overflow-hidden cursor-pointer" onClick={() => onOpenDetails(recipe)}>
        {!imageError && recipe.imageUrl ? (
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#241a13] via-[#1c1612] to-stone-950 p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-900/40 border border-amber-600/40 flex items-center justify-center text-amber-400 mb-2">
              <ChefHat className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-amber-300 font-serif">{recipe.title}</span>
            <span className="text-[10px] text-stone-400 mt-1">Presentación tradicional sobre aguayo andino</span>
          </div>
        )}

        {/* Gradient shadow overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171412] via-black/20 to-black/30 pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold text-stone-100 bg-black/75 backdrop-blur-md border border-amber-500/40 px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
              <Mountain className="w-3 h-3 text-amber-400" />
              <span>{recipe.departmentOrigin}</span>
            </span>
            <span className="text-[10px] font-bold text-amber-200 bg-rose-950/80 backdrop-blur-md border border-rose-500/40 px-2 py-0.5 rounded-full shadow-md">
              {recipe.difficulty}
            </span>
          </div>

          <button
            onClick={handleLikeClick}
            className="pointer-events-auto flex items-center gap-1.5 text-xs text-rose-300 bg-black/75 backdrop-blur-md border border-rose-500/40 px-2.5 py-1 rounded-full hover:bg-rose-950/80 hover:text-rose-200 transition shadow-lg active:scale-95"
            title="K'intu de amor andino"
            aria-label="Dar like a la receta"
          >
            <Heart className={`w-3.5 h-3.5 text-rose-400 fill-rose-500 ${isLikedLocally ? 'scale-125 transition-transform' : ''}`} />
            <span className="font-bold text-[11px]">{recipe.likesCount || 1}</span>
          </button>
        </div>

        {/* Hover Cue Buttons */}
        <div className="absolute bottom-3 right-3 z-10 opacity-90 group-hover:opacity-100 transition flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onOpenStepByStep) onOpenStepByStep(recipe);
              else onOpenDetails(recipe);
            }}
            className="flex items-center gap-1 text-[11px] font-bold text-amber-200 bg-amber-950/85 backdrop-blur-md hover:bg-amber-600 hover:text-white border border-amber-500/50 hover:border-amber-400 px-3 py-1 rounded-full transition shadow-lg active:scale-95"
            title="Ver guía animada de manipulación de ingredientes"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Ver paso a paso</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(recipe);
            }}
            className="flex items-center gap-1 text-[11px] font-bold text-white bg-black/80 backdrop-blur-md hover:bg-stone-800 border border-white/20 hover:border-white/40 px-3 py-1 rounded-full transition shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 text-stone-300" />
            <span>Emplatado</span>
          </button>
        </div>

        {/* Cooking time tag bottom left */}
        <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
          <span className="text-[10px] font-medium text-stone-200 bg-black/70 backdrop-blur-md border border-white/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Clock className="w-3 h-3 text-stone-300" />
            <span>{recipe.prepTimeMinutes} min • {recipe.servings} porciones</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Author & Provenance Info */}
          <div className="flex items-center justify-between text-xs border-b border-[#2e2621] pb-2.5">
            <div className="flex items-center gap-2">
              <AndeanAvatarBadge avatarId={recipe.authorAvatarId} size="xs" />
              <div>
                <span className="text-[11px] text-stone-300 font-semibold block">
                  {recipe.authorName}
                </span>
                <span className="text-[10px] text-stone-500">
                  {recipe.authorRegion || recipe.departmentOrigin}
                </span>
              </div>
            </div>
            {recipe.publishedAt && (
              <span className="text-[10px] text-stone-500">
                {recipe.publishedAt}
              </span>
            )}
          </div>

          {/* Title & Native Title */}
          <div>
            <h4
              onClick={() => onOpenDetails(recipe)}
              className="text-base sm:text-lg font-bold text-stone-100 font-serif group-hover:text-amber-300 transition cursor-pointer leading-snug"
            >
              {recipe.title}
            </h4>
            {recipe.nativeTitle && (
              <p className="text-xs text-amber-400/90 font-serif italic mt-0.5">
                «{recipe.nativeTitle}»
              </p>
            )}
          </div>

          {/* Recipe Description */}
          <p className="text-xs text-stone-300 leading-relaxed line-clamp-3">
            {recipe.description}
          </p>

          {/* ARTISANAL ELEMENTS PRESENTATION BOX */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#1d1815] to-[#221c17] border border-amber-900/40 text-[11px] space-y-2 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 aguayo-ribbon-vertical" />
            <div className="flex items-center gap-1.5 pl-1 text-amber-300 font-semibold text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Emplatado & Artesanía Boliviana:</span>
            </div>
            <ul className="space-y-1 pl-1">
              {artisanalItems.slice(0, 3).map((item, idx) => (
                <li key={idx} className="text-[10.5px] text-stone-300 flex items-start gap-1.5 leading-snug">
                  <span className="text-amber-500 font-bold">•</span>
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Genetic & Altitude Benefit */}
          <div className="p-2.5 rounded-xl bg-[#14110f] border border-emerald-900/30 text-[11px] text-stone-400 flex items-start gap-2">
            <Flame className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="line-clamp-2">
              <strong className="text-emerald-300 font-semibold">Adaptación de Altura: </strong>
              <span>{recipe.geneticBenefitsSummary}</span>
            </div>
          </div>

          {/* Collaborator collective tags */}
          {recipe.collaborators && recipe.collaborators.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <Users className="w-3 h-3 text-stone-500 shrink-0" />
              {recipe.collaborators.slice(0, 2).map((colab, idx) => (
                <span
                  key={idx}
                  className="text-[9.5px] text-stone-400 bg-stone-900/80 border border-stone-800 px-2 py-0.5 rounded-md"
                >
                  {colab}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-4 border-t border-[#2e2621] flex items-center justify-between gap-2 text-xs flex-wrap sm:flex-nowrap">
          <button
            onClick={() => (onOpenStepByStep ? onOpenStepByStep(recipe) : onOpenDetails(recipe))}
            className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-98 shadow-md shadow-amber-950/40 border border-amber-400/50 cursor-pointer min-w-[130px]"
            title="Ver guía animada paso a paso de manipulación de ingredientes"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-200" />
            <span>Ver paso a paso</span>
          </button>

          <button
            onClick={() => onOpenDetails(recipe)}
            className="py-2 px-2.5 rounded-xl bg-[#221c18] hover:bg-[#2e2520] border border-[#3b322b] hover:border-amber-500/40 text-stone-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-98"
            title="Ver ficha cultural y emplatado artesanal"
          >
            <Eye className="w-3.5 h-3.5 text-stone-400" />
            <span>Ficha</span>
          </button>

          {onCookRecipe && (
            <button
              onClick={() => onCookRecipe(recipe.id)}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-rose-700 to-emerald-700 hover:from-rose-600 hover:to-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-md shadow-rose-950/40 active:scale-98 border border-rose-500/30 shrink-0"
              title="Iniciar preparación en Cocina Interactiva"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Cocinar</span>
            </button>
          )}

          <button
            onClick={() => onCopyCode(recipe)}
            className="p-2 rounded-xl bg-[#1e1916] hover:bg-[#28211c] border border-[#352c26] text-stone-300 hover:text-stone-100 transition shrink-0"
            title="Copiar código para compartir"
            aria-label="Copiar código de la receta"
          >
            {isCopied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-stone-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
