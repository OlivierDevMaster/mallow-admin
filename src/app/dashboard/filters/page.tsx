"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ServiceCategoriesManager } from "@/features/services/components/categories";
import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "@/features/services/hooks/queries";
import type { ServiceCategory } from "@/types/models";

export default function ServiceCategoriesPage() {
  const { data: categories = [], isLoading, error } = useCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const handleCategoryCreate = async (data: {
    name: string;
    description: string | null;
  }): Promise<ServiceCategory> => {
    return await createCategory.mutateAsync(data);
  };

  const handleCategoryUpdate = async (
    id: string,
    data: { name: string; description: string | null }
  ) => {
    await updateCategory.mutateAsync({ id, data });
  };

  const handleCategoryDelete = async (id: string) => {
    await deleteCategory.mutateAsync(id);
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Filtres</h2>
          <p className="text-muted-foreground">
            Gérez les filtres et leurs sous-filtres
          </p>
        </div>
      </div>

      {isLoading ? (
        <div>Chargement...</div>
      ) : error ? (
        <div>Oops! Une erreur est survenue.</div>
      ) : (
        <ServiceCategoriesManager
          categories={categories}
          onCategoryCreate={handleCategoryCreate}
          onCategoryUpdate={handleCategoryUpdate}
          onCategoryDelete={handleCategoryDelete}
        />
      )}
    </div>
  );
}
