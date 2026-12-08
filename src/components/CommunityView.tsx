import React, { useState, useMemo } from 'react';
import {
  Users,
  Trophy,
  Share2,
  Plus,
  Heart,
  Copy,
  Download,
  Check,
  Sparkles,
  Mountain,
  Award,
  Layers,
  Search,
  BookOpen,
  X,
  UserCheck,
  ChefHat,
  LayoutGrid,
  List,
  Filter,
} from 'lucide-react';
import { useNutritionGame } from '../context/NutritionGameContext';
import { AndeanRecipe, AndeanHealthGoal } from '../types/nutrition';
import { BOLIVIAN_SUPERFOODS } from '../data/andeanIngredients';
import { AndeanAvatarBadge } from './AndeanAvatarBadge';
import { AndeanProfileModal } from './AndeanProfileModal';
import { CollaborativeRecipeCard } from './CollaborativeRecipeCard';
import { ArtisanalDishModal } from './ArtisanalDishModal';
import { UncommonIngredientsGuideModal } from './UncommonIngredientsGuideModal';
import { CachedImage } from './CachedImage';

interface CommunityViewProps {
  onNavigateToKitchen?: (recipeId?: string) => void;
}

const ARTISANAL_ELEMENT_PRESETS = [
  '🏺 Cazuela rústica de barro cocido vidriado de Tarata (Cochabamba)',
  '🧵 Manta de aguayo tejida en telar de cuatro estacas con tintes de cochinilla',
  '🪵 Cuchara ceremonial tallada en madera nativa de aliso andino',
  '🗿 Batán y uña de granito andino pulido para molienda en frío',
  '🌾 Esterilla y posaplatos tejido en cañas de totora del Lago Titicaca',
  '🥣 Mate de calabaza andina pirograbado con iconografía incaica',
  '🍃 Ramillete silvestre de muña y hierbabuena fresca de la Cordillera',
  '🫑 Gotas de ají nativo de Padilla macerado al sol',
];

const DISH_PHOTO_PRESETS = [
  {
    label: 'Cazuela de Quinua & Tarwi con Queso',
    url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Sopa de Maní en Cerámica con Cañahua',
    url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Chairo Montañés con Chuño en Olla de Barro',
    url: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Bowl del Chasqui con Yacón y Tumbo',
    url: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Elixir de Maca y Amaranto en Taza Roja',
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Trucha en Costra de Quinua sobre Totora',
    url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
  },
];

export const CommunityView: React.FC<CommunityViewProps> = ({ onNavigateToKitchen }) => {
  const {
    state,
    leaderboard,
    allRecipes,
    publishCommunityRecipe,
    likeCommunityRecipe,
    exportRecipeCode,
    importRecipeByCode,
  } = useNutritionGame();

  const [activeSubTab, setActiveSubTab] = useState<'leaderboard' | 'recipes'>('recipes');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('todos');
  const [recipesSearchQuery, setRecipesSearchQuery] = useState<string>('');
  const [recipesDeptFilter, setRecipesDeptFilter] = useState<string>('todos');
  const [recipesViewMode, setRecipesViewMode] = useState<'visual' | 'compact'>('visual');

  // Modal states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedDishForModal, setSelectedDishForModal] = useState<AndeanRecipe | null>(null);
  const [selectedRecipeForStepByStep, setSelectedRecipeForStepByStep] = useState<AndeanRecipe | null>(null);

  // Import / Export state
  const [importCodeInput, setImportCodeInput] = useState('');
  const [importStatus, setImportStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);

  // New Recipe Form State
  const [formTitle, setFormTitle] = useState('');
  const [formNativeTitle, setFormNativeTitle] = useState('');
  const [formDepartment, setFormDepartment] = useState('La Paz');
  const [formDescription, setFormDescription] = useState('');
  const [formPrepTime, setFormPrepTime] = useState(25);
  const [formDifficulty, setFormDifficulty] = useState<'Fácil' | 'Intermedio' | 'Ancestral'>('Fácil');
  const [formHistory, setFormHistory] = useState('');
  const [formBenefits, setFormBenefits] = useState('');
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>(['quinua_real', 'tarwi_chocho']);
  const [formImageUrl, setFormImageUrl] = useState(DISH_PHOTO_PRESETS[0].url);
  const [selectedArtisanalElements, setSelectedArtisanalElements] = useState<string[]>([
    ARTISANAL_ELEMENT_PRESETS[0],
    ARTISANAL_ELEMENT_PRESETS[1],
    ARTISANAL_ELEMENT_PRESETS[2],
  ]);

  // Filter leaderboard
  const filteredLeaderboard = leaderboard.filter((p) => {
    if (selectedDeptFilter === 'todos') return true;
    return (
      p.department.toLowerCase().includes(selectedDeptFilter.toLowerCase()) ||
      p.city.toLowerCase().includes(selectedDeptFilter.toLowerCase())
    );
  });

  // Filter community recipes
  const communityRecipes = useMemo(() => {
    return allRecipes.filter((r) => r.isCommunityCreated);
  }, [allRecipes]);

  const filteredCommunityRecipes = useMemo(() => {
    return communityRecipes.filter((r) => {
      // Department filter
      if (recipesDeptFilter !== 'todos') {
        const matchesDept = r.departmentOrigin.toLowerCase().includes(recipesDeptFilter.toLowerCase());
        if (!matchesDept) return false;
      }
      // Search query filter
      if (recipesSearchQuery.trim()) {
        const q = recipesSearchQuery.toLowerCase();
        const matchesTitle = r.title.toLowerCase().includes(q) || (r.nativeTitle && r.nativeTitle.toLowerCase().includes(q));
        const matchesDesc = r.description.toLowerCase().includes(q);
        const matchesAuthor = (r.authorName && r.authorName.toLowerCase().includes(q)) || false;
        const matchesArtisanal = r.artisanalElements?.some((el) => el.toLowerCase().includes(q)) || false;
        return matchesTitle || matchesDesc || matchesAuthor || matchesArtisanal;
      }
      return true;
    });
  }, [communityRecipes, recipesDeptFilter, recipesSearchQuery]);

  const handleCopyCode = (recipe: AndeanRecipe) => {
    const code = exportRecipeCode(recipe);
    if (code) {
      navigator.clipboard?.writeText(code);
      setCopiedRecipeId(recipe.id);
      setTimeout(() => setCopiedRecipeId(null), 2500);
    }
  };

  const handleImport = () => {
    if (!importCodeInput.trim()) return;
    const res = importRecipeByCode(importCodeInput);
    setImportStatus(res);
    if (res.success) {
      setImportCodeInput('');
      setTimeout(() => {
        setShowImportModal(false);
        setImportStatus(null);
        setActiveSubTab('recipes');
      }, 1500);
    }
  };

  const handlePublishRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    publishCommunityRecipe({
      title: formTitle.trim(),
      nativeTitle: formNativeTitle.trim(),
      departmentOrigin: formDepartment,
      description: formDescription.trim() || 'Receta andina nutritiva creada en colaboración con la comunidad.',
      difficulty: formDifficulty,
      prepTimeMinutes: Number(formPrepTime) || 20,
      servings: 2,
      healthGoalsTargeted: [state.activeGoal as AndeanHealthGoal],
      imageUrl: formImageUrl,
      artisanalElements: selectedArtisanalElements.length > 0 ? selectedArtisanalElements : [ARTISANAL_ELEMENT_PRESETS[0]],
      collaborators: ['Comunidad NutriAndina', 'Alacena Colaborativa'],
      requiredIngredients: selectedIngredientIds.map((id) => ({
        ingredientId: id,
        amountGrams: 120,
        isKeySuperfood: true,
      })),
      steps: [
        {
          order: 1,
          actionText: 'Lavar y frotar los superalimentos en agua de vertiente andina para liberar sus minerales.',
          technique: 'lavado',
          durationSeconds: 8,
          tipAndino: 'El lavado manual elimina amargores y respeta el germen nativo.',
        },
        {
          order: 2,
          actionText: 'Procesar los ingredientes en batán de piedra o cocer a fuego lento en cazuela de barro.',
          technique: 'hervido',
          durationSeconds: 15,
          tipAndino: 'La cocción lenta en barro distribuye el calor parejo en el altiplano y valles.',
        },
        {
          order: 3,
          actionText: 'Emplatar sobre aguayo tradicional con vajilla artesanal y decorar con hierbas andinas.',
          technique: 'reposo',
          durationSeconds: 5,
          tipAndino: 'Servir caliente para acompañar las mañanas y tardes de montaña.',
        },
      ],
      culturalHistory: formHistory.trim() || 'Inspirada en las memorias vivas y técnicas ancestrales de las familias bolivianas.',
      geneticBenefitsSummary: formBenefits.trim() || 'Aporte balanceado de macronutrientes andinos, hierro y antioxidantes celulares.',
    });

    setShowCreateModal(false);
    setActiveSubTab('recipes');
    // reset
    setFormTitle('');
    setFormNativeTitle('');
    setFormDescription('');
    setFormHistory('');
    setFormBenefits('');
  };

  const departmentPills = [
    { id: 'todos', label: 'Todos los Departamentos' },
    { id: 'la paz', label: '🏔️ La Paz (Altiplano)' },
    { id: 'cochabamba', label: '🌽 Cochabamba (Valles)' },
    { id: 'oruro', label: '🦙 Oruro (Meseta)' },
    { id: 'potosí', label: '⛰️ Potosí (Tierras Altas)' },
    { id: 'chuquisaca', label: '🌶️ Chuquisaca (Valles Cálidos)' },
    { id: 'yungas', label: '🌿 Yungas (Trópico Andino)' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Sub-navigation bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#2e2621] pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-rose-900/40 to-amber-900/30 text-amber-400 border border-amber-500/30">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-100 font-serif">
              Comunidad & Ayni Nutricional
            </h2>
            <p className="text-xs text-stone-400">
              Recetas colaborativas con arte boliviano y tabla de guardianes andinos
            </p>
          </div>
        </div>

        {/* Sub-tab switches */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#14100e] border border-[#2e2621]">
          <button
            onClick={() => setActiveSubTab('recipes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'recipes'
                ? 'bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 text-white shadow-lg shadow-rose-950/40'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Galería de Recetas Colaborativas ({communityRecipes.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('leaderboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeSubTab === 'leaderboard'
                ? 'bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 text-white shadow-lg shadow-rose-950/40'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Tabla de Guardianes</span>
          </button>
        </div>
      </div>

      {/* SUBTAB 1: COLLABORATIVE RECIPES VISUAL CARD GALLERY */}
      {activeSubTab === 'recipes' && (
        <div className="space-y-6 text-left">
          {/* Hero Banner with Aguayo ribbon */}
          <div className="rounded-3xl bg-gradient-to-r from-[#171412] via-[#201a15] to-amber-950/40 border border-[#2e2621] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Canal Colaborativo en Vivo • Artefactos Artesanales de Bolivia</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-stone-100 font-serif">
                Galería de Tarjetas Visuales: Cocina Colaborativa Andina
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Explora cada plato terminado en vajilla de barro cocido vidriado, telares de aguayo tradicional, bateas de madera tallada y piedras de batán. Recetas cocreadas por comunidades y familias bolivianas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setSelectedRecipeForStepByStep(filteredCommunityRecipes[0] || communityRecipes[0] || null)}
                className="rounded-xl bg-gradient-to-r from-amber-700/60 via-amber-600/50 to-amber-700/60 hover:from-amber-600 hover:to-amber-500 border border-amber-500/60 px-4 py-2.5 text-xs font-bold text-amber-200 hover:text-white transition flex items-center gap-2 shadow-lg shadow-amber-950/40 cursor-pointer"
                title="Aprende a manipular chuño, quinua real, tarwi y otros ingredientes ancestrales"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Guías de Manipulación (Paso a Paso)</span>
              </button>

              <button
                onClick={() => setShowCreateModal(true)}
                className="rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition flex items-center gap-2 shadow-lg shadow-rose-950/40 border border-rose-500/30"
              >
                <Plus className="w-4 h-4" />
                <span>Publicar Receta (+150 XP)</span>
              </button>

              <button
                onClick={() => setShowImportModal(true)}
                className="rounded-xl bg-[#221a15] hover:bg-[#2c221b] border border-stone-700 px-3.5 py-2.5 text-xs font-bold text-stone-200 transition flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Importar Código</span>
              </button>
            </div>
          </div>

          {/* Filtering and View Mode Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3 rounded-2xl bg-[#171412] border border-[#2e2621]">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={recipesSearchQuery}
                onChange={(e) => setRecipesSearchQuery(e.target.value)}
                placeholder="Buscar por plato, superalimento o elemento artesanal (ej: tarata, batán, quinua)..."
                className="w-full rounded-xl bg-stone-950 border border-stone-800 pl-10 pr-4 py-2 text-xs text-stone-200 focus:border-amber-500 focus:outline-none placeholder-stone-500"
              />
              {recipesSearchQuery && (
                <button
                  onClick={() => setRecipesSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* View Mode Toggle & Results Count */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-stone-400 font-medium">
                {filteredCommunityRecipes.length} receta{filteredCommunityRecipes.length === 1 ? '' : 's'}
              </span>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-stone-950 border border-stone-800">
                <button
                  onClick={() => setRecipesViewMode('visual')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                    recipesViewMode === 'visual'
                      ? 'bg-amber-600 text-white shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title="Galería Visual con Fotografía y Vajilla"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="text-[11px] hidden sm:inline">Tarjetas Visuales</span>
                </button>
                <button
                  onClick={() => setRecipesViewMode('compact')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                    recipesViewMode === 'compact'
                      ? 'bg-amber-600 text-white shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title="Modo Lista Compacta"
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="text-[11px] hidden sm:inline">Lista</span>
                </button>
              </div>
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {departmentPills.map((pill) => (
              <button
                key={pill.id}
                onClick={() => setRecipesDeptFilter(pill.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                  recipesDeptFilter === pill.id
                    ? 'bg-amber-950/80 border-amber-500/80 text-amber-200 shadow-sm'
                    : 'bg-[#151210] border-[#2c241f] text-stone-400 hover:text-stone-200 hover:border-stone-700'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* RECIPE CARDS GRID / LIST */}
          {filteredCommunityRecipes.length === 0 ? (
            <div className="rounded-3xl bg-[#171412] border border-[#2e2621] p-12 text-center text-stone-400 space-y-4">
              <ChefHat className="w-12 h-12 mx-auto text-amber-600/60" />
              <div className="space-y-1">
                <h4 className="text-base font-bold text-stone-200 font-serif">
                  No se encontraron recetas con estos filtros
                </h4>
                <p className="text-xs text-stone-400">
                  Prueba cambiando la búsqueda o el departamento seleccionado.
                </p>
              </div>
              <button
                onClick={() => {
                  setRecipesDeptFilter('todos');
                  setRecipesSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold transition"
              >
                Restablecer Filtros
              </button>
            </div>
          ) : (
            <div
              className={
                recipesViewMode === 'visual'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-3'
              }
            >
              {filteredCommunityRecipes.map((recipe) => (
                <CollaborativeRecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  viewMode={recipesViewMode}
                  onLike={likeCommunityRecipe}
                  onCopyCode={handleCopyCode}
                  isCopied={copiedRecipeId === recipe.id}
                  onOpenDetails={(r) => setSelectedDishForModal(r)}
                  onOpenStepByStep={(r) => setSelectedRecipeForStepByStep(r)}
                  onCookRecipe={onNavigateToKitchen}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: LEADERBOARD OF GUARDIANS */}
      {activeSubTab === 'leaderboard' && (
        <div className="space-y-4 text-left">
          {/* Department Filter for Leaderboard */}
          <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#171412] border border-[#2e2621]">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-stone-400" />
              <span className="text-xs font-bold text-stone-300">Filtrar por Territorio:</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {departmentPills.map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setSelectedDeptFilter(pill.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                    selectedDeptFilter === pill.id
                      ? 'bg-amber-950/80 border-amber-500 text-amber-200'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Leaderboard Table / Cards */}
          <div className="rounded-3xl bg-[#171412] border border-[#2e2621] p-5 shadow-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 aguayo-ribbon-subtle" />
            <div className="space-y-2">
              {filteredLeaderboard.map((player, index) => {
                const isCurrent = player.isCurrentUser;
                const rank = index + 1;

                return (
                  <div
                    key={player.id}
                    className={`p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
                      isCurrent
                        ? 'bg-amber-950/40 border-amber-500/60 shadow-lg shadow-amber-950/30'
                        : rank === 1
                        ? 'bg-[#221c17] border-amber-600/40'
                        : 'bg-[#14110f] border-stone-800/80 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 text-center shrink-0">
                        {rank === 1 ? (
                          <span className="text-xl">🥇</span>
                        ) : rank === 2 ? (
                          <span className="text-xl">🥈</span>
                        ) : rank === 3 ? (
                          <span className="text-xl">🥉</span>
                        ) : (
                          <span className="text-xs font-bold text-stone-500">#{rank}</span>
                        )}
                      </div>

                      <AndeanAvatarBadge avatarId={player.avatarId} size="sm" />

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-stone-100 font-serif">
                            {player.name}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] font-bold text-amber-300 bg-amber-950 border border-amber-600/50 px-2 py-0.5 rounded-full">
                              Tú
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-stone-400">
                          {player.city} ({player.altitudeMeters}m) • {player.title}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-bold text-amber-300 font-mono">
                        {player.points.toLocaleString()} XP
                      </div>
                      <div className="text-[10px] text-stone-500">
                        {player.badgesCount} emblemas
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* DETAILED ARTISANAL INSPECTION MODAL */}
      <ArtisanalDishModal
        recipe={selectedDishForModal}
        isOpen={selectedDishForModal !== null}
        onClose={() => setSelectedDishForModal(null)}
        onLike={likeCommunityRecipe}
        onCopyCode={handleCopyCode}
        isCopied={selectedDishForModal ? copiedRecipeId === selectedDishForModal.id : false}
        onCookRecipe={onNavigateToKitchen}
        onOpenStepByStep={(r) => setSelectedRecipeForStepByStep(r)}
      />

      {/* UNCOMMON TRADITIONAL INGREDIENTS STEP-BY-STEP ANIMATED GUIDE MODAL */}
      <UncommonIngredientsGuideModal
        isOpen={selectedRecipeForStepByStep !== null}
        onClose={() => setSelectedRecipeForStepByStep(null)}
        recipeContext={selectedRecipeForStepByStep}
        onCookRecipe={onNavigateToKitchen}
      />

      {/* MODAL: CREAR RECETA COMUNITARIA CON ELEMENTOS ARTESANALES */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-xl rounded-3xl bg-[#171412] border border-amber-600/40 p-6 sm:p-7 shadow-2xl text-stone-100 max-h-[92vh] overflow-y-auto relative text-left">
            <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-100 rounded-full hover:bg-stone-800 transition"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-5 pt-1">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-600/30 to-rose-700/30 text-amber-400 border border-amber-500/40">
                <ChefHat className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-stone-100 font-serif">
                  Publicar Receta Colaborativa Andina
                </h3>
                <p className="text-xs text-stone-400">
                  Comparte tu plato con la comunidad y selecciona la vajilla artesanal de emplatado
                </p>
              </div>
            </div>

            <form onSubmit={handlePublishRecipe} className="space-y-4 text-xs">
              <div>
                <label className="text-stone-300 font-semibold block mb-1">
                  Título del Plato *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ej: Pesque de Quinua con Crema de Tarwi en Cazuela de Barro"
                  className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-stone-200 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-300 font-semibold block mb-1">
                    Título Nativo (Quechua / Aymara)
                  </label>
                  <input
                    type="text"
                    value={formNativeTitle}
                    onChange={(e) => setFormNativeTitle(e.target.value)}
                    placeholder="Ej: Jupa Pesque Tarata"
                    className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-stone-200 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-stone-300 font-semibold block mb-1">
                    Departamento de Origen
                  </label>
                  <select
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-stone-200 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="La Paz">La Paz (Altiplano & Yungas)</option>
                    <option value="Cochabamba">Cochabamba (Valles & Mizque)</option>
                    <option value="Oruro">Oruro (Meseta & Salar)</option>
                    <option value="Potosí">Potosí (Tierras Altas)</option>
                    <option value="Chuquisaca">Chuquisaca (Valles & Sucre)</option>
                    <option value="Tarija">Tarija</option>
                    <option value="Santa Cruz">Santa Cruz</option>
                    <option value="Beni">Beni</option>
                    <option value="Pando">Pando</option>
                  </select>
                </div>
              </div>

              {/* Dish Photo Preset Selector */}
              <div>
                <label className="text-stone-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Fotografía del Plato Terminado con Emplatado Artesanal</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DISH_PHOTO_PRESETS.map((preset, idx) => (
                    <div
                      key={idx}
                      onClick={() => setFormImageUrl(preset.url)}
                      className={`cursor-pointer rounded-xl overflow-hidden border p-1 transition relative ${
                        formImageUrl === preset.url
                          ? 'border-amber-500 bg-amber-950/40 ring-2 ring-amber-500/50'
                          : 'border-stone-800 bg-stone-950 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <CachedImage
                        src={preset.url}
                        alt={preset.label}
                        fallbackEmoji="🍲"
                        fallbackText={preset.label}
                        className="w-full h-14 object-cover rounded-lg mb-1"
                      />
                      <span className="text-[10px] text-stone-300 block line-clamp-1 text-center font-medium">
                        {preset.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Artisanal Elements Selector */}
              <div>
                <label className="text-stone-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Elementos Artesanales del Emplatado (Selecciona los utilizados)</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-36 overflow-y-auto p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  {ARTISANAL_ELEMENT_PRESETS.map((element, idx) => {
                    const checked = selectedArtisanalElements.includes(element);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2 cursor-pointer text-[11px] p-1.5 rounded-lg transition ${
                          checked ? 'bg-amber-950/60 text-amber-200' : 'text-stone-400 hover:bg-stone-900'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            if (checked) {
                              setSelectedArtisanalElements((prev) => prev.filter((el) => el !== element));
                            } else {
                              setSelectedArtisanalElements((prev) => [...prev, element]);
                            }
                          }}
                          className="mt-0.5 rounded border-stone-700 text-amber-600 focus:ring-0"
                        />
                        <span className="leading-tight">{element}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-stone-300 font-semibold block mb-1">
                  Descripción & Sabor del Plato
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe la textura, la armonía de sabores y la forma en que se comparte en la mesa..."
                  className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2 text-stone-200 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-stone-300 font-semibold block mb-1">
                  Superalimentos Clave
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-32 overflow-y-auto p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  {BOLIVIAN_SUPERFOODS.map((ing) => {
                    const checked = selectedIngredientIds.includes(ing.id);
                    return (
                      <label
                        key={ing.id}
                        className="flex items-center gap-2 cursor-pointer text-[11px] p-1 rounded hover:bg-stone-900"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            if (checked) {
                              setSelectedIngredientIds((prev) => prev.filter((i) => i !== ing.id));
                            } else {
                              setSelectedIngredientIds((prev) => [...prev, ing.id]);
                            }
                          }}
                          className="rounded border-stone-700 text-amber-600 focus:ring-0"
                        />
                        <span>{ing.imageEmoji} {ing.name.split('/')[0]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-stone-300 font-semibold block mb-1">
                  Impacto Genético & Beneficio de Altura
                </label>
                <input
                  type="text"
                  value={formBenefits}
                  onChange={(e) => setFormBenefits(e.target.value)}
                  placeholder="Ej: Aporte concentrado de hierro no hemo y vasodilatación mitocondrial a más de 3.600m."
                  className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2 text-stone-200 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#2e2621]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-stone-800 text-stone-300 font-bold hover:bg-stone-700 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 text-white font-bold transition shadow-lg shadow-rose-950/40 border border-rose-500/30"
                >
                  Publicar a la Galería (+150 XP)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: IMPORTAR RECETA POR CÓDIGO */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl bg-[#171412] border border-stone-700 p-6 shadow-2xl text-stone-100 relative text-left">
            <div className="absolute top-0 left-0 right-0 h-1.5 aguayo-ribbon" />
            <button
              onClick={() => setShowImportModal(false)}
              className="absolute top-4 right-4 p-1 text-stone-400 hover:text-stone-100 rounded-full hover:bg-stone-800 transition"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4 pt-1">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-100 font-serif">Importar Receta Compartida</h3>
                <p className="text-xs text-stone-400">Pega el código generado por otro usuario andino</p>
              </div>
            </div>

            {importStatus && (
              <div
                className={`mb-3 p-3 rounded-xl text-xs flex items-center gap-2 border ${
                  importStatus.success
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                }`}
              >
                <span>{importStatus.message}</span>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <textarea
                rows={4}
                value={importCodeInput}
                onChange={(e) => setImportCodeInput(e.target.value)}
                placeholder="Pega el código aquí (formato Base64 codificado)..."
                className="w-full font-mono text-[11px] rounded-xl bg-stone-950 border border-stone-800 p-3 text-stone-200 focus:border-amber-500 focus:outline-none"
              />

              <button
                onClick={handleImport}
                className="w-full rounded-xl bg-gradient-to-r from-rose-700 via-amber-600 to-emerald-700 hover:from-rose-600 hover:via-amber-500 hover:to-emerald-600 py-2.5 font-bold text-white transition shadow-md"
              >
                Decodificar e Importar a mi Galería
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Personalizar Identidad y Avatar Andino */}
      <AndeanProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </div>
  );
};
