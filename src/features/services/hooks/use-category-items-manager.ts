"use client";

import {
  IconDotsVertical,
  IconPlus,
  IconTrash,
  IconPencil,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useCategoryItems,
  useCreateCategoryItem,
  useDeleteCategoryItem,
  useUpdateCategoryItem,
} from "../hooks/queries";
import { useState } from "react";
import { CategoryItem } from "../components/categories";

type Params = {
  categoryId: string | null;
};
export default function useCategoryItemsManager({ categoryId }: Params) {
  const [itemFormOpen, setItemFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CategoryItem | null>(null);
  const [deleteItemDialogOpen, setDeleteItemDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<CategoryItem | null>(null);

  const categoryItemsQuery = useCategoryItems(categoryId || "");
  const items: CategoryItem[] =
    (categoryItemsQuery.data as CategoryItem[]) || [];

  const createCategoryItem = useCreateCategoryItem();
  const updateCategoryItem = useUpdateCategoryItem();
  const deleteCategoryItem = useDeleteCategoryItem();

  const handleItemFormSubmit = async (data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }) => {
    if (!categoryId) return;

    try {
      if (selectedItem) {
        await updateCategoryItem.mutateAsync({ id: selectedItem.id, data });
      } else {
        await createCategoryItem.mutateAsync({ categoryId: categoryId, data });
      }
      setSelectedItem(null);
      setItemFormOpen(false);
    } catch (error) {
      throw error;
    }
  };

  const handleItemDeleteConfirm = async () => {
    if (!itemToDelete) return;
    try {
      await deleteCategoryItem.mutateAsync(itemToDelete.id);
      setItemToDelete(null);
      setDeleteItemDialogOpen(false);
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteItem = (item: CategoryItem) => {
    setItemToDelete(item);
    setDeleteItemDialogOpen(true);
  };

  const handleCreateItem = () => {
    setSelectedItem(null);
    setItemFormOpen(true);
  };

  const handleEditItem = (item: CategoryItem) => {
    setSelectedItem(item);
    setItemFormOpen(true);
  };

  return {
    items,
    loading: categoryItemsQuery.isLoading,
    error: categoryItemsQuery.error,
    itemFormOpen,
    setItemFormOpen,
    selectedItem,
    deleteItemDialogOpen,
    setDeleteItemDialogOpen,
    itemToDelete,
    handleItemFormSubmit,
    handleItemDeleteConfirm,
    handleDeleteItem,
    handleCreateItem,
    handleEditItem,
  };
}
