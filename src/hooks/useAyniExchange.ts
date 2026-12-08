/**
 * Social / Asynchronous Epistemic Gifting Hook - Ayni Exchange
 * NutriAndina Bolivia
 *
 * Implements the ancestral Andean principle of Ayni (reciprocal labor & gifting).
 * Allows players to send harvested superfoods to allied Chasquis across Bolivia
 * and claim reciprocal botanical gifts and daily community XP chests.
 */

import { useState, useEffect, useCallback } from 'react';
import { AyniContact, AyniExchangeState } from '../types/chasquiLiveOps';
import { getChasquiDateKey } from './useChasquiLiveOps';
import { useNutritionGame } from '../context/NutritionGameContext';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';
import confetti from 'canvas-confetti';

const AYNI_STORAGE_KEY = 'nutriandina_ayni_exchange_v2';

const DEFAULT_AYNI_CONTACTS: AyniContact[] = [
  {
    id: 'chasqui_wayra',
    name: 'Wayra Quispe',
    title: 'Chasqui de las Sendas de Sorata',
    region: 'Valles',
    community: 'Yungas de La Paz',
    altitudeMeters: 2700,
    avatarEmoji: '🦜',
    favoredIngredientId: 'wakataya_huacatay',
    favoredIngredientName: 'Wakataya / Huacatay',
    favoredIngredientEmoji: '🌿',
    giftReceivedToday: false,
    reciprocalReward: {
      ingredientId: 'chirimoya_valle',
      ingredientName: 'Chirimoya Dulce de los Valles',
      emoji: '🍈',
      grams: 200,
      xp: 120,
      thankYouMessage: '¡Jallalla hermano viajero! Te envío Chirimoya fresca de nuestros huertos para tu ascenso.',
    },
  },
  {
    id: 'chasqui_nayra',
    name: 'Nayra Mamani',
    title: 'Amauta Botánica de Tiwanaku',
    region: 'Altiplano',
    community: 'Riberas del Titikaka',
    altitudeMeters: 3812,
    avatarEmoji: '🦙',
    favoredIngredientId: 'canahua',
    favoredIngredientName: 'Cañahua Nativa',
    favoredIngredientEmoji: '🌾',
    giftReceivedToday: false,
    reciprocalReward: {
      ingredientId: 'chuno_tunta',
      ingredientName: 'Ch\'uño Tunta Liofilizado',
      emoji: '🥔',
      grams: 250,
      xp: 150,
      thankYouMessage: 'Tu ofrenda nutre a la comunidad. Que este Ch\'uño del lago proteja tu resistencia.',
    },
  },
  {
    id: 'chasqui_kuntur',
    name: 'Kuntur Flores',
    title: 'Guardián del Valle de Mizque',
    region: 'Valles',
    community: 'Cono Sur de Cochabamba',
    altitudeMeters: 2558,
    avatarEmoji: '🦅',
    favoredIngredientId: 'mani_criollo',
    favoredIngredientName: 'Maní Criollo Tostado',
    favoredIngredientEmoji: '🥜',
    giftReceivedToday: false,
    reciprocalReward: {
      ingredientId: 'aji_nativo_padilla',
      ingredientName: 'Ají Dulce de Padilla',
      emoji: '🌶️',
      grams: 150,
      xp: 130,
      thankYouMessage: '¡El ayni florece! Recibe este ají nativo para activar tu metabolismo celular.',
    },
  },
  {
    id: 'chasqui_sumak',
    name: 'Sumak Calvimontes',
    title: 'Explorador del Río Manuripi',
    region: 'Amazonía',
    community: 'Madidi y Riberalta',
    altitudeMeters: 140,
    avatarEmoji: '🦫',
    favoredIngredientId: 'castana_amazonica',
    favoredIngredientName: 'Castaña Amazónica',
    favoredIngredientEmoji: '🌰',
    giftReceivedToday: false,
    reciprocalReward: {
      ingredientId: 'tumbo_andino',
      ingredientName: 'Tumbo Silvestre',
      emoji: '🍋',
      grams: 180,
      xp: 140,
      thankYouMessage: 'Desde la selva húmeda compartimos este fruto cargado de vitamina C silvestre.',
    },
  },
  {
    id: 'chasqui_inti',
    name: 'Inti Choque',
    title: 'Chasqui de la Isla del Sol',
    region: 'Altiplano',
    community: 'Santuario de Copacabana',
    altitudeMeters: 3820,
    avatarEmoji: '🐆',
    favoredIngredientId: 'muna_khoa',
    favoredIngredientName: 'Muña Khoa Andina',
    favoredIngredientEmoji: '🌱',
    giftReceivedToday: false,
    reciprocalReward: {
      ingredientId: 'quinua_real',
      ingredientName: 'Quinua Real de Altura',
      emoji: '🥣',
      grams: 200,
      xp: 160,
      thankYouMessage: 'La reciprocidad es la ley de la montaña. Aquí tienes quinua de las islas sagradas.',
    },
  },
];

function loadInitialAyniState(): AyniExchangeState {
  const today = getChasquiDateKey();
  const fallback: AyniExchangeState = {
    dateKey: today,
    contacts: DEFAULT_AYNI_CONTACTS,
    totalGiftsSentToday: 0,
    dailyChestClaimed: false,
    communityKarma: 45,
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = localStorage.getItem(AYNI_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(AYNI_STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    const parsed: AyniExchangeState = JSON.parse(raw);

    // New day reset
    if (parsed.dateKey !== today) {
      const refreshed: AyniExchangeState = {
        dateKey: today,
        contacts: DEFAULT_AYNI_CONTACTS.map((c) => ({
          ...c,
          giftReceivedToday: false,
        })),
        totalGiftsSentToday: 0,
        dailyChestClaimed: false,
        communityKarma: (parsed.communityKarma || 45) + 5,
      };
      localStorage.setItem(AYNI_STORAGE_KEY, JSON.stringify(refreshed));
      return refreshed;
    }

    return {
      ...fallback,
      ...parsed,
    };
  } catch {
    return fallback;
  }
}

export function useAyniExchange() {
  const [state, setState] = useState<AyniExchangeState>(loadInitialAyniState);
  const { state: gameState, modifyPantryStock, addXP, triggerCelebration } = useNutritionGame();

  const saveState = useCallback((nextState: AyniExchangeState) => {
    setState(nextState);
    try {
      localStorage.setItem(AYNI_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // ignore
    }
  }, []);

  // Send an Ayni gift of harvested ingredients to a community ally
  const sendAyniGift = useCallback(
    (contactId: string, ingredientId: string, gramsToSend = 100) => {
      const contact = state.contacts.find((c) => c.id === contactId);
      if (!contact) {
        return { success: false, message: 'Contacto no encontrado en la red de Chasquis.' };
      }

      if (contact.giftReceivedToday) {
        return { success: false, message: `${contact.name} ya recibió tu intercambio de Ayni hoy.` };
      }

      // Check current pantry stock
      const availableGrams = gameState.pantryStock?.[ingredientId] || 0;
      if (availableGrams < gramsToSend) {
        return {
          success: false,
          message: `No tienes suficientes gramos en tu despensa (Tienes ${availableGrams}g, requieres ${gramsToSend}g).`,
        };
      }

      // Deduct stock from user pantry
      modifyPantryStock(ingredientId, -gramsToSend);

      // Give reciprocal reward from the ally
      const reward = contact.reciprocalReward;
      if (reward) {
        modifyPantryStock(reward.ingredientId, reward.grams);
        addXP(reward.xp, `Ayni: Intercambio con ${contact.name}`);
      }

      retroAudio.playCollectSound();
      haptics.trigger('success');

      // Update state
      const updatedContacts = state.contacts.map((c) =>
        c.id === contactId ? { ...c, giftReceivedToday: true } : c
      );

      const nextGiftsSent = state.totalGiftsSentToday + 1;
      const nextKarma = state.communityKarma + 25;

      const updated: AyniExchangeState = {
        ...state,
        contacts: updatedContacts,
        totalGiftsSentToday: nextGiftsSent,
        communityKarma: nextKarma,
      };

      saveState(updated);

      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.7 },
      });

      return {
        success: true,
        message: `¡Ayni completado con ${contact.name}! Entregaste ${gramsToSend}g y recibiste ${reward?.grams}g de ${reward?.ingredientName}.`,
        reward,
      };
    },
    [state, gameState.pantryStock, modifyPantryStock, addXP, saveState]
  );

  // Claim Daily Community Ayni Chest
  const claimDailyAyniChest = useCallback(() => {
    if (state.totalGiftsSentToday === 0) {
      return {
        success: false,
        message: 'Envía al menos 1 ofrenda de Ayni a un Chasqui aliado hoy para abrir el Cofre Comunitario.',
      };
    }

    if (state.dailyChestClaimed) {
      return {
        success: false,
        message: 'Ya reclamaste el Cofre Comunitario de Ayni el día de hoy.',
      };
    }

    const bonusXP = 250;
    addXP(bonusXP, 'Cofre Comunitario del Ayni');

    // Give bonus superfood (e.g. 200g Quinua Real)
    modifyPantryStock('quinua_real', 200);

    retroAudio.playSuccessSound();
    haptics.trigger('success');

    triggerCelebration({
      id: `ayni_chest_${Date.now()}`,
      type: 'challenge_completed',
      title: '¡Cofre Comunitario del Ayni!',
      subtitle: `Has honrado la reciprocidad andina. Recibiste +${bonusXP} XP y 200g de Quinua Real sagrada.`,
      xpReward: bonusXP,
      emoji: '🎁',
    });

    confetti({
      particleCount: 90,
      spread: 90,
      origin: { y: 0.5 },
    });

    const updated: AyniExchangeState = {
      ...state,
      dailyChestClaimed: true,
      communityKarma: state.communityKarma + 50,
    };

    saveState(updated);

    return {
      success: true,
      message: `¡Cofre Comunitario reclamado! +${bonusXP} XP y +200g de Quinua Real añadidos a tu despensa.`,
    };
  }, [state, addXP, modifyPantryStock, triggerCelebration, saveState]);

  return {
    contacts: state.contacts,
    totalGiftsSentToday: state.totalGiftsSentToday,
    dailyChestClaimed: state.dailyChestClaimed,
    communityKarma: state.communityKarma,
    canClaimChest: state.totalGiftsSentToday >= 1 && !state.dailyChestClaimed,
    sendAyniGift,
    claimDailyAyniChest,
  };
}
