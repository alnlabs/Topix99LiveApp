import axios from 'axios';
import { APP_CONFIG } from '../config/AppConfig';
import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV({ id: 'news-cache' });
const CACHE_EXPIRY = 2 * 60 * 60 * 1000; // 2 hours

export interface NewsArticle {
    title: string;
    description: string;
    content: string;
    link: string;
    image_url: string | null;
    pubDate: string;
    source_id: string;
    source_icon?: string;
}

export interface NewsResponse {
    status: string;
    totalResults: number;
    results: NewsArticle[];
}

export type NewsCategory =
    | 'top' | 'business' | 'technology' | 'sports' | 'entertainment'
    | 'health' | 'science' | 'politics' | 'crime' | 'environment'
    | 'world' | 'food' | 'tourism';

const newsApiClient = axios.create({
    baseURL: APP_CONFIG.NEWS_API.BASE_URL,
});

export const newsApi = {
    /**
     * Get top headlines by category
     */
    getTopHeadlines: async (category?: NewsCategory, country?: string, language?: string, region?: string): Promise<NewsResponse> => {
        const cacheKey = `latest_${category || 'top'}_${country || APP_CONFIG.NEWS_API.DEFAULT_COUNTRY}_${language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE}_${region || 'all'}`;

        // Check cache
        const cached = storage.getString(cacheKey);
        if (cached) {
            const { timestamp, data } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_EXPIRY) {
                console.log(`[NewsAPI] Serving from cache: ${cacheKey}`);
                return data;
            }
        }

        console.log(`[NewsAPI] Fetching from network: ${cacheKey}`);
        try {
            const response = await newsApiClient.get('/latest', {
                params: {
                    apikey: APP_CONFIG.NEWS_API.API_KEY,
                    category: category || 'top',
                    country: country || APP_CONFIG.NEWS_API.DEFAULT_COUNTRY,
                    language: language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE,
                    ...(region && { region }),
                },
            });

            // Save to cache
            storage.set(cacheKey, JSON.stringify({ timestamp: Date.now(), data: response.data }));

            return response.data;
        } catch (error: any) {
            console.error(`[NewsAPI] Network error (${cacheKey}):`, error.message);

            // Stale Fallback: If network fails or credits exhausted, return last cached data if available
            if (cached) {
                const { data } = JSON.parse(cached);
                console.warn(`[NewsAPI] Returning STALE fallback data for: ${cacheKey}`);
                return data;
            }

            if (error.response) {
                console.error(`[NewsAPI] Error data:`, error.response.data);
            }
            throw error;
        }
    },

    /**
     * Search news articles
     */
    searchNews: async (query: string, language?: string): Promise<NewsResponse> => {
        const cacheKey = `search_${query}_${language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE}`;

        // Check cache
        const cached = storage.getString(cacheKey);
        if (cached) {
            const { timestamp, data } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_EXPIRY) {
                console.log(`[NewsAPI] Serving from cache: ${cacheKey}`);
                return data;
            }
        }

        console.log(`[NewsAPI] Fetching from network: ${cacheKey}`);
        try {
            const response = await newsApiClient.get('/news', {
                params: {
                    apikey: APP_CONFIG.NEWS_API.API_KEY,
                    q: query,
                    language: language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE,
                },
            });

            // Save to cache
            storage.set(cacheKey, JSON.stringify({ timestamp: Date.now(), data: response.data }));

            return response.data;
        } catch (error: any) {
            console.error(`[NewsAPI] Network error (${cacheKey}):`, error.message);

            // Stale Fallback
            if (cached) {
                const { data } = JSON.parse(cached);
                console.warn(`[NewsAPI] Returning STALE fallback data for: ${cacheKey}`);
                return data;
            }

            if (error.response) {
                console.error(`[NewsAPI] Error data:`, error.response.data);
            }
            throw error;
        }
    },
};
