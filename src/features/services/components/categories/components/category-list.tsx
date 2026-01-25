"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  IconDotsVertical,
  IconPlus,
  IconTrash,
  IconPencil,
  IconEye,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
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
import { CategoryForm } from "./category-form";
import { DeleteCategoryDialog } from "./delete-category-dialog";
import type { ServiceCategory } from "../types";

interface CategoryListProps {
  categories: ServiceCategory[];
  onUpdate: (
    id: string,
    data: { name: string; description: string | null }
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onCreate: (data: {
    name: string;
    description: string | null;
  }) => Promise<void>;
}

export function CategoryList({
  categories,
  onUpdate,
  onDelete,
  onCreate,
}: CategoryListProps) {
  const router = useRouter();
  const [formOpen, setFormOpen] = React.useState(false);
  const [selectedCategory, setSelectedCategory] =
    React.useState<ServiceCategory | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [categoryToDelete, setCategoryToDelete] =
    React.useState<ServiceCategory | null>(null);

  const handleEdit = (category: ServiceCategory) => {
    setSelectedCategory(category);
    setFormOpen(true);
  };

  const handleDelete = (category: ServiceCategory) => {
    setCategoryToDelete(category);
    setDeleteDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedCategory(null);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: {
    name: string;
    description: string | null;
  }) => {
    if (selectedCategory) {
      await onUpdate(selectedCategory.id, data);
    } else {
      await onCreate(data);
    }
    setSelectedCategory(null);
  };

  const handleDeleteConfirm = async () => {
    if (categoryToDelete) {
      await onDelete(categoryToDelete.id);
      setCategoryToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Catégories de services</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-[70px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    Aucune catégorie. Cliquez sur "Ajouter une catégorie" pour
                    commencer.
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow
                    key={category.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() =>
                      router.push(`/dashboard/filters/${category.id}`)
                    }
                  >
                    <TableCell className="font-medium">
                      <Button
                        variant="link"
                        className="text-foreground w-fit px-0 text-left h-auto font-medium"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/dashboard/filters/${category.id}`);
                        }}
                      >
                        {category.name}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {category.description || "Aucune description"}
                      </span>
                    </TableCell>

                    <TableCell onClick={(e) => e.stopPropagation()}>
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
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/dashboard/filters/${category.id}`);
                            }}
                          >
                            <IconEye className="mr-2 size-4" />
                            Voir
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(category);
                            }}
                          >
                            <IconPencil className="mr-2 size-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(category);
                            }}
                          >
                            <IconTrash className="mr-2 size-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CategoryForm
        open={formOpen}
        onOpenChange={setFormOpen}
        category={selectedCategory}
        onSubmit={handleFormSubmit}
      />

      <DeleteCategoryDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        category={categoryToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
}
