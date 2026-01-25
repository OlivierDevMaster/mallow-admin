"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  IconArrowLeft,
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CategoryForm } from "@/features/services/components/categories/components/category-form";
import { CategoryItemForm } from "@/features/services/components/categories/components/category-item-form";
import { DeleteCategoryDialog } from "@/features/services/components/categories/components/delete-category-dialog";
import { DeleteCategoryItemDialog } from "@/features/services/components/categories/components/delete-category-item-dialog";
import type {
  ServiceCategory,
  CategoryItem,
} from "@/features/services/components/categories";
import {
  useCategory,
  useCategoryItems,
  useUpdateCategory,
  useDeleteCategory,
  useCreateCategoryItem,
  useUpdateCategoryItem,
  useDeleteCategoryItem,
} from "@/features/services/hooks/queries";

import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CategoryItemsSection from "@/features/services/components/category-items-section";

type BreadCrumbDemoProps = {
  label: string;
  id: string;
};
export function BreadcrumbDemo({ label, id }: BreadCrumbDemoProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/dashboard/filters">Filters</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={`/dashboard/filters/${id}`}>{label}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [categoryId, setCategoryId] = React.useState<string | null>(null);
  const [editCategoryFormOpen, setEditCategoryFormOpen] = React.useState(false);
  const [deleteCategoryDialogOpen, setDeleteCategoryDialogOpen] =
    React.useState(false);

  // Get category ID from params
  React.useEffect(() => {
    async function getCategoryId() {
      const resolvedParams = await params;
      setCategoryId(resolvedParams.id);
    }
    getCategoryId();
  }, [params]);

  // React Query hooks
  const {
    data: category,
    isLoading: categoryLoading,
    error: categoryError,
  } = useCategory(categoryId || "");

  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const loading = categoryLoading;

  const handleEditCategory = () => {
    setEditCategoryFormOpen(true);
  };

  const handleDeleteCategory = () => {
    setDeleteCategoryDialogOpen(true);
  };

  const handleCategoryFormSubmit = async (data: {
    name: string;
    description: string | null;
  }) => {
    if (!category) return;
    try {
      await updateCategory.mutateAsync({ id: category.id, data });
      setEditCategoryFormOpen(false);
    } catch (error) {
      throw error;
    }
  };

  const handleCategoryDeleteConfirm = async () => {
    if (!category) return;
    try {
      await deleteCategory.mutateAsync(category.id);
      router.push("/dashboard/filters");
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="text-center py-8">Chargement...</div>
      </div>
    );
  }

  if (categoryError) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="text-center py-8 text-destructive">
          Oops! Une erreur est survenue.
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="text-center py-8">Catégorie non trouvée</div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-2">
      <BreadcrumbDemo label={category.name} id={category.id} />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">
              Filtre "{category.name}"
            </h2>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
              size="icon"
            >
              <IconDotsVertical />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            <DropdownMenuItem onClick={handleEditCategory}>
              <IconPencil className="mr-2 size-4" />
              Modifier
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={handleDeleteCategory}
            >
              <IconTrash className="mr-2 size-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-col gap-6">
        {/* Category Details */}
        <Card>
          <CardHeader>
            <CardTitle>Informations de la catégorie</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div>
              <Label className="text-sm font-semibold">Description</Label>
              <div className="mt-2 text-sm text-muted-foreground">
                {category.description || "Aucune description"}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-semibold">
                  Date de création
                </Label>
                <div className="mt-2 text-sm text-muted-foreground">
                  {new Date(category.created_at).toLocaleString("fr-FR")}
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold">
                  Dernière mise à jour
                </Label>
                <div className="mt-2 text-sm text-muted-foreground">
                  {new Date(category.updated_at).toLocaleString("fr-FR")}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Items Section */}
        <CategoryItemsSection categoryId={category.id} />
      </div>

      {/* Category Edit Form */}
      <CategoryForm
        open={editCategoryFormOpen}
        onOpenChange={setEditCategoryFormOpen}
        category={category}
        onSubmit={handleCategoryFormSubmit}
      />

      {/* Category Delete Dialog */}
      <DeleteCategoryDialog
        open={deleteCategoryDialogOpen}
        onOpenChange={setDeleteCategoryDialogOpen}
        category={category}
        onConfirm={handleCategoryDeleteConfirm}
      />
    </div>
  );
}
