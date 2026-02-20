import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createMMKV } from 'react-native-mmkv';

const mmkvStorage = createMMKV();

const zustandStorage = {
  setItem: (name: string, value: string) => mmkvStorage.set(name, value),
  getItem: (name: string) => mmkvStorage.getString(name) ?? null,
  removeItem: (name: string) => (mmkvStorage as any).delete(name),
};

export interface FollowedArea {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
}

interface SubscriptionState {
  followedAreas: FollowedArea[];
  bookmarkedPostIds: string[];
  followArea: (area: Omit<FollowedArea, 'id'>) => void;
  unfollowArea: (id: string) => void;
  toggleBookmark: (postId: string) => void;
  isBookmarked: (postId: string) => boolean;
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      followedAreas: [],
      bookmarkedPostIds: [],

      followArea: (area) => {
        const newArea: FollowedArea = {
          ...area,
          id: `${area.latitude}-${area.longitude}-${Date.now()}`,
        };
        set((state) => ({
          followedAreas: [...state.followedAreas, newArea],
        }));
      },

      unfollowArea: (id) => {
        set((state) => ({
          followedAreas: state.followedAreas.filter((a) => a.id !== id),
        }));
      },

      toggleBookmark: (postId) => {
        set((state) => {
          const isBookmarked = state.bookmarkedPostIds.includes(postId);
          return {
            bookmarkedPostIds: isBookmarked
              ? state.bookmarkedPostIds.filter((id) => id !== postId)
              : [...state.bookmarkedPostIds, postId],
          };
        });
      },

      isBookmarked: (postId) => {
        return get().bookmarkedPostIds.includes(postId);
      },
    }),
    {
      name: 'subscription-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
