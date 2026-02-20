import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
const { MMKV } = require('react-native-mmkv');
const mmkvStorage = new MMKV();

const zustandStorage = {
  setItem: (name: string, value: string) => mmkvStorage.set(name, value),
  getItem: (name: string) => mmkvStorage.getString(name) ?? null,
  removeItem: (name: string) => mmkvStorage.delete(name),
};

export interface Notification {
  id: string;
  title: string;
  body: string;
  timestamp: number;
  isRead: boolean;
  type: 'civic' | 'alert' | 'community';
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  unreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],

      addNotification: (notif) => {
        const newNotif: Notification = {
          ...notif,
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
          isRead: false,
        };
        set((state) => ({
          notifications: [newNotif, ...state.notifications],
        }));
      },

      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        }));
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        }));
      },

      clearAll: () => {
        set({ notifications: [] });
      },

      unreadCount: () => {
        return get().notifications.filter((n) => !n.isRead).length;
      },
    }),
    {
      name: 'notification-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
