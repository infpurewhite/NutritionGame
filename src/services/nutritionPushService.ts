// Service Worker Push & Notification Service for NutriAndina Bolivia PWA
// Provides push notification dispatch, Service Worker registration integration,
// and tailored daily reminders aligned with the user's Andean nutritional goals.

import { AndeanHealthGoal } from '../types/nutrition';
import { ANDEAN_HEALTH_GOALS } from '../data/andeanIngredients';

export interface PushNotificationPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: Record<string, unknown>;
  actions?: Array<{ action: string; title: string }>;
}

export interface ServiceWorkerPushStatus {
  isServiceWorkerSupported: boolean;
  isPushSupported: boolean;
  isNotificationSupported: boolean;
  permission: NotificationPermission;
  isServiceWorkerActive: boolean;
}

/**
 * Inspects device & browser capabilities for PWA Service Worker & Push Notifications
 */
export async function getServiceWorkerPushStatus(): Promise<ServiceWorkerPushStatus> {
  const isSW = typeof window !== 'undefined' && 'serviceWorker' in navigator;
  const isNotification = typeof window !== 'undefined' && 'Notification' in window;
  const isPush = typeof window !== 'undefined' && 'PushManager' in window;
  const permission: NotificationPermission = isNotification ? Notification.permission : 'denied';

  let isServiceWorkerActive = false;
  if (isSW) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      isServiceWorkerActive = Boolean(reg && (reg.active || reg.installing || reg.waiting));
    } catch {
      isServiceWorkerActive = false;
    }
  }

  return {
    isServiceWorkerSupported: isSW,
    isPushSupported: isPush,
    isNotificationSupported: isNotification,
    permission,
    isServiceWorkerActive,
  };
}

/**
 * Returns the active ServiceWorkerRegistration, waiting if necessary
 */
export async function getReadyServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    // Wait for the PWA Service Worker to be ready
    const registration = await navigator.serviceWorker.ready;
    return registration;
  } catch (err) {
    console.warn('[NutriAndina SW] Failed to obtain ready service worker:', err);
    return null;
  }
}

/**
 * Generates tailored daily reminders with cultural wisdom and biochemical rationale
 * for each of the Andean health goals.
 */
export function getDailyGoalReminderContent(
  goal: AndeanHealthGoal,
  playerName: string = '',
  altitudeMeters: number = 3640
) {
  const goalDef = ANDEAN_HEALTH_GOALS.find((g) => g.id === goal);
  const goalName = goalDef?.shortTitle || 'Nutrición Andina';
  const namePrefix = playerName.trim() ? `${playerName.trim()}, ` : '';

  switch (goal) {
    case 'oxigenacion_altura':
      return {
        title: `🏔️ Recordatorio de Altura (${altitudeMeters}m)`,
        body: `${namePrefix}para optimizar tu oxigenación y hemoglobina, incluye hoy Quinua Real o Cañahua en tu comida. Su hierro bioactivo y quercetina previenen la fatiga del soroche.`,
        tip: 'Tip andino: Añade jugo de tumbo o limón para triplicar la biodisponibilidad del hierro vegetal.',
        tag: 'nutriandina-oxigenacion',
        recommendedSuperfoods: ['Quinua Real', 'Cañahua', 'Tumbo'],
        targetPath: '/?tab=pantry',
      };

    case 'microbioma_ancestral':
      return {
        title: '🥔 Cuidado de tu Microbioma Andino',
        body: `${namePrefix}¿ya consumiste almidón resistente hoy? El Chuño Tunta y el Yacón nutren las cepas de bifidobacterias protectoras de tu microbiota.`,
        tip: 'Tip andino: El chuño remojado y cocido a fuego lento maximiza la formación de almidón retrógrado RS3.',
        tag: 'nutriandina-microbioma',
        recommendedSuperfoods: ['Chuño Tunta', 'Yacón', 'Oca Andina'],
        targetPath: '/?tab=pantry',
      };

    case 'fuerza_vital':
      return {
        title: '💪 Meta Proteica: Fuerza & Músculo',
        body: `${namePrefix}el Tarwi Chocho aporta 44g de proteína vegetal completa por cada 100g. Asegura hoy tus aminoácidos esenciales para recuperación y masa muscular.`,
        tip: 'Tip andino: Combina tarwi con quinua o amaranto para un balance de aminoácidos de máxima síntesis proteica.',
        tag: 'nutriandina-fuerza',
        recommendedSuperfoods: ['Tarwi Chocho', 'Quinua Real', 'Amaranto'],
        targetPath: '/?tab=pantry',
      };

    case 'longevidad_antioxidante':
      return {
        title: '✨ Protección Celular & Longevidad',
        body: `${namePrefix}la radiación UV en los Andes exige escudos celulares: el Maíz Morado (antocianina C3G) y el Camu Camu / Tumbo neutralizan los radicales libres.`,
        tip: 'Tip andino: Una infusión tibia de cáscara de maíz morado con canela cuida tus arterias y endotelio vascular.',
        tag: 'nutriandina-longevidad',
        recommendedSuperfoods: ['Maíz Morado', 'Tumbo', 'Chía Chiquitana'],
        targetPath: '/?tab=pantry',
      };

    case 'control_glucemico':
      return {
        title: '⚖️ Energía Estable: Control Glucémico',
        body: `${namePrefix}evita picos de insulina: la Cañahua y el Yacón tienen índice glucémico bajo y proveen fibra soluble que estabiliza tu energía durante el día.`,
        tip: 'Tip andino: Consume una cucharada de pito de cañahua con agua tibia antes de las comidas pesadas.',
        tag: 'nutriandina-glucosa',
        recommendedSuperfoods: ['Cañahua', 'Yacón', 'Quinua'],
        targetPath: '/?tab=pantry',
      };

    default:
      return {
        title: `🌾 Recordatorio NutriAndina: ${goalName}`,
        body: `${namePrefix}conecta hoy con la sabiduría alimentaria boliviana. Revisa tu alacena virtual y registra tu plato andino saludable.`,
        tip: 'Tip andino: La biodiversidad de pisos ecológicos es el mayor tesoro nutricional de Bolivia.',
        tag: 'nutriandina-general',
        recommendedSuperfoods: ['Quinua Real', 'Tarwi Chocho', 'Chuño Tunta'],
        targetPath: '/?tab=pantry',
      };
  }
}

/**
 * Dispatches a push notification through the registered PWA Service Worker.
 * If the browser / environment does not allow service worker notifications,
 * it safely falls back to window Notification with in-app awareness.
 */
export async function dispatchServiceWorkerNotification(payload: PushNotificationPayload): Promise<{
  success: boolean;
  method: 'service_worker' | 'window_notification' | 'unsupported';
  error?: string;
}> {
  if (typeof window === 'undefined') {
    return { success: false, method: 'unsupported', error: 'No browser window available' };
  }

  // Check notification permission
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return {
      success: false,
      method: 'unsupported',
      error: 'Permiso de notificaciones no concedido',
    };
  }

  const notificationOptions = {
    body: payload.body,
    icon: payload.icon || '/pwa-192x192.png',
    badge: payload.badge || '/icon.svg',
    tag: payload.tag || 'nutriandina-notification',
    renotify: true,
    vibrate: [200, 100, 200],
    data: payload.data || { url: '/', timestamp: Date.now() },
    actions: payload.actions || [
      { action: 'open_pantry', title: 'Ver Alacena' },
      { action: 'open_recipes', title: 'Ver Recetas' },
    ],
  };

  // Method 1: Use registered Service Worker (standard PWA recommendation)
  if ('serviceWorker' in navigator) {
    try {
      const registration = await getReadyServiceWorker();
      if (registration && registration.showNotification) {
        await registration.showNotification(payload.title, notificationOptions);

        // Also post message to active service worker controller for logging / handling
        if (navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({
            type: 'SHOW_NOTIFICATION_VIA_SW',
            payload: {
              title: payload.title,
              options: notificationOptions,
            },
          });
        }

        return { success: true, method: 'service_worker' };
      }
    } catch (swError) {
      console.warn('[NutriAndina] Service Worker showNotification failed, trying fallback:', swError);
    }
  }

  // Method 2: Fallback to window Notification constructor
  try {
    const notifOptions: NotificationOptions = {
      body: payload.body,
      icon: payload.icon || '/pwa-192x192.png',
      badge: payload.badge || '/icon.svg',
    };
    if (payload.tag) {
      notifOptions.tag = payload.tag;
    }
    const notif = new Notification(payload.title, notifOptions);
    notif.onclick = () => {
      window.focus();
      notif.close();
    };
    return { success: true, method: 'window_notification' };
  } catch (windowError) {
    return {
      success: false,
      method: 'unsupported',
      error: String(windowError),
    };
  }
}

/**
 * Triggers the daily nutritional goal push notification using the Service Worker
 */
export async function sendDailyGoalPushReminder(
  goal: AndeanHealthGoal,
  playerName: string = '',
  altitudeMeters: number = 3640
) {
  const content = getDailyGoalReminderContent(goal, playerName, altitudeMeters);

  const result = await dispatchServiceWorkerNotification({
    title: content.title,
    body: content.body,
    tag: content.tag,
    data: {
      url: content.targetPath,
      goal,
      timestamp: Date.now(),
    },
    actions: [
      { action: 'open_pantry', title: '🌾 Ver Alacena' },
      { action: 'open_recipes', title: '🍲 Cocinar Receta' },
    ],
  });

  // Always record last sent timestamp in localStorage to prevent multiple daily alerts
  // regardless of native Notification permission status (applies to in-app toast alerts as well)
  const todayKey = new Date().toISOString().split('T')[0];
  try {
    localStorage.setItem(`nutriandina_last_daily_goal_reminder`, todayKey);
    localStorage.setItem(`nutriandina_last_reminder_time`, new Date().toISOString());
  } catch {
    // Ignore localStorage errors in private browsing
  }

  return { result, content };
}

/**
 * Triggers an altitude hydration alert via the Service Worker
 */
export async function sendAltitudeHydrationPushAlert(altitudeMeters: number = 3640) {
  const isHighAltitude = altitudeMeters >= 3000;
  const title = `💧 Hidratación en Altura (${altitudeMeters} m.s.n.m.)`;
  const body = isHighAltitude
    ? 'El aire seco y la menor presión atmosférica aumentan la pérdida de agua por respiración. Bebe agua fresca o un mate tibio de muña.'
    : 'Mantén una hidratación constante para facilitar el metabolismo de carbohidratos complejos andinos.';

  return dispatchServiceWorkerNotification({
    title,
    body,
    tag: 'nutriandina-hydration',
    data: {
      url: '/',
      altitude: altitudeMeters,
      timestamp: Date.now(),
    },
    actions: [
      { action: 'open_pantry', title: 'Ver Infusiones' },
    ],
  });
}
