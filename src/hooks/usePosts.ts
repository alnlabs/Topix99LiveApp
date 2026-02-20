import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../api/postsApi';

export const usePosts = (params?: { lat?: number; lng?: number; radius?: number }) => {
  return useQuery({
    queryKey: ['posts', params],
    queryFn: () => getPosts(params),
  });
};
