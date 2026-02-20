import { useQuery } from '@tanstack/react-query';
import { newsApi, NewsCategory } from '../api/newsApi';

export const useNews = (category: NewsCategory = 'top', country?: string, language?: string, region?: string | null) => {
    return useQuery({
        queryKey: ['news', category, country, language, region],
        queryFn: () => newsApi.getTopHeadlines(category, country, language, region || undefined),
        staleTime: 2 * 60 * 60 * 1000, // 2 hours
        gcTime: 2 * 60 * 60 * 1000, // 2 hours
    });
};
