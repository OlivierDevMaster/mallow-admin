"use client";

import * as React from "react";
import { IconPlus, IconDotsVertical, IconTrash, IconPencil } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CategoryForm } from "./category-form";
import { CategoryItemForm } from "./category-item-form";
import { DeleteCategoryDialog } from "./delete-category-dialog";
import { DeleteCategoryItemDialog } from "./delete-category-item-dialog";
import type { ServiceCategory, CategoryItem } from "../types";

interface CategoryDetailsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: ServiceCategory | null;
  items: CategoryItem[];
  onCategoryUpdate: (
    id: string,
    data: { name: string; description: string | null }
  ) => Promise<void>;
  onCategoryDelete: (id: string) => Promise<void>;
  onItemCreate: (
    categoryId: string,
    data: {
      name: string;
      description: string | null;
      color_hex: string | null;
      min_length: number | null;
      max_length: number | null;
    }
  ) => Promise<CategoryItem>;
  onItemUpdate: (
    id: string,
    data: {
      name: string;
      description: string | null;
      color_hex: string | null;
      min_length: number | null;
      max_length: number | null;
    }
  ) => Promise<void>;
  onItemDelete: (id: string) => Promise<void>;
}

export function CategoryDetailsSheet({
  open,
  onOpenChange,
  category,
  items,
  onCategoryUpdate,
  onCategoryDelete,
  onItemCreate,
  onItemUpdate,
  onItemDelete,
}: CategoryDetailsSheetProps) {
  const [editCategoryFormOpen, setEditCategoryFormOpen] = React.useState(false);
  const [deleteCategoryDialogOpen, setDeleteCategoryDialogOpen] =
    React.useState(false);
  const [itemFormOpen, setItemFormOpen] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<CategoryItem | null>(
    null
  );
  const [deleteItemDialogOpen, setDeleteItemDialogOpen] = React.useState(false);
  const [itemToDelete, setItemToDelete] = React.useState<CategoryItem | null>(
    null
  );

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
    if (category) {
      await onCategoryUpdate(category.id, data);
      setEditCategoryFormOpen(false);
    }
  };

  const handleCategoryDeleteConfirm = async () => {
    if (category) {
      await onCategoryDelete(category.id);
      setDeleteCategoryDialogOpen(false);
      onOpenChange(false);
    }
  };

  const handleCreateItem = () => {
    setSelectedItem(null);
    setItemFormOpen(true);
  };

  const handleEditItem = (item: CategoryItem) => {
    setSelectedItem(item);
    setItemFormOpen(true);
  };

  const handleDeleteItem = (item: CategoryItem) => {
    setItemToDelete(item);
    setDeleteItemDialogOpen(true);
  };

  const handleItemFormSubmit = async (data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }) => {
    if (!category) return;

    if (selectedItem) {
      await onItemUpdate(selectedItem.id, data);
    } else {
      await onItemCreate(category.id, data);
    }
    setSelectedItem(null);
    setItemFormOpen(false);
  };

  const handleItemDeleteConfirm = async () => {
    if (itemToDelete) {
      await onItemDelete(itemToDelete.id);
      setItemToDelete(null);
      setDeleteItemDialogOpen(false);
    }
  };

  if (!category) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <div className="flex items-center justify-between">
              <div>
                <SheetTitle>{category.name}</SheetTitle>
                <SheetDescription>
                  Détails de la catégorie et gestion des items
                </SheetDescription>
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
          </SheetHeader>

          <div className="flex flex-col gap-6 py-4 px-4">
            {/* Category Details */}
            <div className="flex flex-col gap-4">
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
            </div>

            {/* Items Section */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <Label className="text-lg font-semibold">
                  Items ({items.length})
                </Label>
                <Button onClick={handleCreateItem} size="sm">
                  <IconPlus className="size-4" />
                  Ajouter un item
                </Button>
              </div>

              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Couleur</TableHead>
                      <TableHead>Durée</TableHead>
                      <TableHead className="w-[70px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="h-24 text-center"
                        >
                          Aucun item. Cliquez sur "Ajouter un item" pour
                          commencer.
                        </TableCell>
                      </TableRow>
                    ) : (
                      items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">
                            {item.name}
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {item.description || "Aucune description"}
                            </span>
                          </TableCell>
                          <TableCell>
                            {item.color_hex ? (
                              <div className="flex items-center gap-2">
                                <div
                                  className="size-4 rounded border"
                                  style={{ backgroundColor: item.color_hex }}
                                />
                                <span className="text-sm">{item.color_hex}</span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">
                                -
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {item.min_length && item.max_length
                                ? `${item.min_length}-${item.max_length} min`
                                : item.min_length
                                  ? `${item.min_length}+ min`
                                  : item.max_length
                                    ? `≤${item.max_length} min`
                                    : "-"}
                            </span>
                          </TableCell>
                          <TableCell>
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
                                  onClick={() => handleEditItem(item)}
                                >
                                  <IconPencil className="mr-2 size-4" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => handleDeleteItem(item)}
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
              </div>
            </div>
          </div>

          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Fermer</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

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

      {/* Item Form */}
      <CategoryItemForm
        open={itemFormOpen}
        onOpenChange={setItemFormOpen}
        categoryId={category.id}
        item={selectedItem}
        onSubmit={handleItemFormSubmit}
      />

      {/* Item Delete Dialog */}
      <DeleteCategoryItemDialog
        open={deleteItemDialogOpen}
        onOpenChange={setDeleteItemDialogOpen}
        item={itemToDelete}
        onConfirm={handleItemDeleteConfirm}
      />
    </>
  );
}
