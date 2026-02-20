import { create } from 'zustand';
import { createMMKV } from 'react-native-mmkv';
import { NewsCategory } from '../api/newsApi';

const storage = createMMKV({ id: 'news-storage' });

interface NewsStore {
    selectedCategories: NewsCategory[];
    country: string;
    language: string;
    region: string | null;
    sortBy: 'publishedAt' | 'relevance';
    setSelectedCategories: (categories: NewsCategory[]) => void;
    toggleCategory: (category: NewsCategory) => void;
    setCountry: (country: string) => void;
    setLanguage: (language: string) => void;
    setRegion: (region: string | null) => void;
    setSortBy: (sortBy: 'publishedAt' | 'relevance') => void;
}

const DEFAULT_CATEGORIES: NewsCategory[] = ['top', 'technology'];
const DEFAULT_COUNTRY = 'in';
const DEFAULT_LANGUAGE = 'en';

export const useNewsStore = create<NewsStore>((set) => ({
    selectedCategories: JSON.parse(storage.getString('selectedCategories') || JSON.stringify(DEFAULT_CATEGORIES)),
    country: storage.getString('country') || DEFAULT_COUNTRY,
    language: storage.getString('language') || DEFAULT_LANGUAGE,
    region: storage.getString('region') || null,
    sortBy: 'publishedAt',

    setSelectedCategories: (categories) => {
        storage.set('selectedCategories', JSON.stringify(categories));
        set({ selectedCategories: categories });
    },

    toggleCategory: (category) => {
        set((state) => {
            const isSelected = state.selectedCategories.includes(category);
            const newCategories = isSelected
                ? state.selectedCategories.filter((c) => c !== category)
                : [...state.selectedCategories, category];

            storage.set('selectedCategories', JSON.stringify(newCategories));
            return { selectedCategories: newCategories };
        });
    },

    setCountry: (country) => {
        storage.set('country', country);
        // Clear region if moving away from India or just to be safe
        if (country !== 'in') {
            try {
                (storage as any).delete('region');
            } catch (e) {}
            set({ country, region: null });
        } else {
            set({ country });
        }
    },

    setLanguage: (language) => {
        storage.set('language', language);
        set({ language });
    },

    setRegion: (region) => {
        if (region) {
            storage.set('region', region);
        } else {
            try {
                (storage as any).delete('region');
            } catch (e) {}
        }
        set({ region });
    },

    setSortBy: (sortBy) => {
        set({ sortBy });
    },
}));
