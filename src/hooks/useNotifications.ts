import { useState, useEffect, useCallback } from 'react';
import {
  dispatchServiceWorkerNotification,
  getServiceWorkerPushStatus,
  PushNotificationPayload,
} from '../services/nutritionPushService';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  category: 'reminder' | 'achievement' | 'challenge' | 'community';
}

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isServiceWorkerActive, setIsServiceWorkerActive] = useState<boolean>(false);
  const [isPushSupported, setIsPushSupported] = useState<boolean>(false);
  const [inAppNotifications, setInAppNotifications] = useState<AppNotification[]>([]);

  // Inspect environment and Service Worker readiness on mount
  useEffect(() => {
    let isMounted = true;

    async function checkStatus() {
      if (typeof window === 'undefined') return;
      const status = await getServiceWorkerPushStatus();
      if (!isMounted) return;

      setIsSupported(status.isNotificationSupported);
      setPermission(status.permission);
      setIsServiceWorkerActive(status.isServiceWorkerActive);
      setIsPushSupported(status.isPushSupported);
    }

    checkStatus();

    // Listen for Service Worker ready & message events
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        if (isMounted) setIsServiceWorkerActive(true);
      }).catch(() => {});

      const handleSwMessage = (event: MessageEvent) => {
        if (event.data?.type === 'NOTIFICATION_ACTION_CLICK') {
          console.log('[NutriAndina PWA] Notification action received from SW:', event.data);
          // If action provided, we can handle view changes or emit events
          if (event.data.targetPath && window.location.search !== event.data.targetPath) {
            window.history.pushState({}, '', event.data.targetPath);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }
        }
      };

      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      return () => {
        isMounted = false;
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      };
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    try {
      const result = await Notification.requestPermission();
      setPermission(result);

      // Re-check SW registration status after permission change
      const status = await getServiceWorkerPushStatus();
      setIsServiceWorkerActive(status.isServiceWorkerActive);

      return result === 'granted';
    } catch {
      return false;
    }
  }, []);

  const clearNotification = useCallback((id: string) => {
    setInAppNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const sendNotification = useCallback(
    (
      title: string,
      body: string,
      category: AppNotification['category'] = 'reminder',
      customPayload?: Partial<PushNotificationPayload>
    ) => {
      const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;

      // 1. Add to in-app notification state (deduplicating identical title within active list)
      setInAppNotifications((prev) => {
        const isDuplicate = prev.some(
          (n) => n.title === title && (n.category === category || n.body === body)
        );
        if (isDuplicate) {
          return prev;
        }
        return [
          {
            id: notifId,
            title,
            body,
            timestamp: new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }),
            category,
          },
          ...prev.slice(0, 4),
        ];
      });

      // Auto-dismiss in-app toast after 8 seconds
      setTimeout(() => {
        clearNotification(notifId);
      }, 8000);

      // 2. Dispatch system push notification via the registered PWA Service Worker
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        dispatchServiceWorkerNotification({
          title,
          body,
          tag: customPayload?.tag || `nutriandina-${category}`,
          icon: customPayload?.icon || '/pwa-192x192.png',
          badge: customPayload?.badge || '/icon.svg',
          data: customPayload?.data || { url: '/', category, timestamp: Date.now() },
          actions: customPayload?.actions || [
            { action: 'open_pantry', title: 'Ver Alacena' },
            { action: 'open_recipes', title: 'Ver Recetas' },
          ],
        }).catch((err) => {
          console.warn('[NutriAndina] Notification dispatch failed:', err);
        });
      }
    },
    [clearNotification]
  );

  return {
    isSupported,
    permission,
    isServiceWorkerActive,
    isPushSupported,
    requestPermission,
    sendNotification,
    inAppNotifications,
    clearNotification,
  };
}
