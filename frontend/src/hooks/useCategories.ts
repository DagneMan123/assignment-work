import { useQuery } from '@tanstack/react-query';
import { categoriesApi } from '../services/api';
import { Category } from '../types';

interface UseCategoriesOptions {
  limit?: number;
  withCount?: boolean;
  enabled?: boolean;
}

// ይህ ስም ነው warning እየሰጠ ያለው
interface CategoryResponse {
  success: boolean;
  data: Category[];
  message?: string;
}

export const useCategories = (options: UseCategoriesOptions = {}) => {
  const { limit = 10, withCount = true, enabled = true } = options;

  return useQuery<Category[]>({
    queryKey: ['categories', { limit, withCount }],
    queryFn: async () => {
      const params = { limit, withCount };
      const response = await categoriesApi.getAll(params);
      
      // እዚህ ጋር 'as CategoryResponse' በማለት ስሙን እንጠቀምበታለን
      // አሁን Warning-ው ይጠፋል
      const result = response as unknown as CategoryResponse;
      
      return result.data || []; 
    },
    enabled,
    initialData: [],
  });
};