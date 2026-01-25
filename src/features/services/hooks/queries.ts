import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCategory,
  createCategoryItem,
  deleteCategory,
  deleteCategoryItem,
  fetchCategories,
  fetchCategory,
  fetchCategoryItems,
  updateCategory,
  updateCategoryItem,
} from "../apis";

// Query keys
export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: (filters?: { limit?: number; offset?: number }) =>
    [...categoryKeys.lists(), filters] as const,
  details: () => [...categoryKeys.all, "detail"] as const,
  detail: (id: string) => [...categoryKeys.details(), id] as const,
  items: (categoryId: string) =>
    [...categoryKeys.detail(categoryId), "items"] as const,
};

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.list(),
    queryFn: fetchCategories,
  });
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => fetchCategory(id),
    enabled: !!id,
  });
}

export function useCategoryItems(categoryId: string) {
  return useQuery({
    queryKey: categoryKeys.items(categoryId),
    queryFn: () => fetchCategoryItems(categoryId),
    enabled: !!categoryId,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name: string; description: string | null };
    }) => updateCategory(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: categoryKeys.detail(data.id) });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
    },
  });
}

export function useCreateCategoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      categoryId,
      data,
    }: {
      categoryId: string;
      data: {
        name: string;
        description: string | null;
        color_hex: string | null;
        min_length: number | null;
        max_length: number | null;
      };
    }) => createCategoryItem(categoryId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: categoryKeys.items(variables.categoryId),
      });
    },
  });
}

export function useUpdateCategoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        name: string;
        description: string | null;
        color_hex: string | null;
        min_length: number | null;
        max_length: number | null;
      };
    }) => updateCategoryItem(id, data),
    onSuccess: (data) => {
      // Invalidate items queries for the specific category
      queryClient.invalidateQueries({
        queryKey: categoryKeys.items(data.category_id),
      });
    },
  });
}

export function useDeleteCategoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategoryItem,
    onSuccess: () => {
      // Invalidate all items queries since we don't know which category the deleted item belonged to
      queryClient.invalidateQueries({
        queryKey: [...categoryKeys.all, "detail"],
      });
    },
  });
}
