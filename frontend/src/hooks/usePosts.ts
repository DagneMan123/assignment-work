import { useQuery } from '@tanstack/react-query';
import { postsApi } from '../services/api';
import { Post, PaginatedResponse } from '../types';

interface UsePostsOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
  category?: string;
  tag?: string;
  search?: string;
  enabled?: boolean;
}

export const usePosts = (options: UsePostsOptions = {}) => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'created_at',
    sortOrder = 'DESC',
    category,
    tag,
    search,
    enabled = true,
  } = options;

  return useQuery({
    queryKey: ['posts', { page, limit, sortBy, sortOrder, category, tag, search }],
    queryFn: async () => {
      const params = {
        page,
        limit,
        sortBy,
        sortOrder,
        category,
        tag,
        search,
      };
      const response = await postsApi.getAll(params);
      return response.data as PaginatedResponse<Post>;
    },
    enabled,
    placeholderData: {
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit,
        totalPages: 0,
      },
    },
  });
};