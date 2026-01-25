"use client";

import * as React from "react";
import { toast } from "sonner";

import { CategoryList } from "./category-list";
import { ServiceCategory, ServiceCategoryItem } from "@/types/models";

interface Props {
  categories: ServiceCategory[];
  onCategoryCreate: (data: {
    name: string;
    description: string | null;
  }) => Promise<ServiceCategory>;
  onCategoryUpdate: (
    id: string,
    data: { name: string; description: string | null }
  ) => Promise<void>;
  onCategoryDelete: (id: string) => Promise<void>;
}

export function ServiceCategoriesManager({
  categories,
  onCategoryCreate,
  onCategoryUpdate,
  onCategoryDelete,
}: Props) {
  const handleCategoryCreate = async (data: {
    name: string;
    description: string | null;
  }) => {
    try {
      await onCategoryCreate(data);
      toast.success("Catégorie créée avec succès");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors de la création de la catégorie"
      );
    }
  };

  const handleCategoryUpdate = async (
    id: string,
    data: { name: string; description: string | null }
  ) => {
    try {
      await onCategoryUpdate(id, data);
      toast.success("Catégorie mise à jour avec succès");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour de la catégorie"
      );
    }
  };

  const handleCategoryDelete = async (id: string) => {
    try {
      await onCategoryDelete(id);
      toast.success("Catégorie supprimée avec succès");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors de la suppression de la catégorie"
      );
    }
  };

  return (
    <CategoryList
      categories={categories}
      onUpdate={handleCategoryUpdate}
      onDelete={handleCategoryDelete}
      onCreate={handleCategoryCreate}
    />
  );
}
