import { create } from 'zustand';
import GetLocation from 'react-native-get-location';

interface LocationState {
  latitude: number;
  longitude: number;
  radius: number; // in meters
  isFetching: boolean;
  error: string | null;
  setRadius: (radius: number) => void;
  setLocation: (lat: number, lng: number) => void;
  fetchCurrentLocation: () => Promise<void>;
}

export const useLocationStore = create<LocationState>((set) => ({
  latitude: 17.385, // Default Hyderabad
  longitude: 78.4867,
  radius: 1000, // Default 1km
  isFetching: false,
  error: null,
  setRadius: (radius) => set({ radius }),
  setLocation: (latitude, longitude) => set({ latitude, longitude }),
  fetchCurrentLocation: async () => {
    set({ isFetching: true, error: null });
    try {
      const location = await GetLocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
      });
      set({
        latitude: location.latitude,
        longitude: location.longitude,
        isFetching: false
      });
    } catch (err: any) {
      set({
        error: err.message || 'Failed to get location',
        isFetching: false
      });
      throw err;
    }
  },
}));
