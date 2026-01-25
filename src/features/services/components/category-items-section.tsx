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
import { CategoryItemForm } from "./categories/components/category-item-form";
import { DeleteCategoryItemDialog } from "./categories/components/delete-category-item-dialog";
import useCategoryItemsManager from "../hooks/use-category-items-manager";

type Props = {
  categoryId: string | null;
};

export default function CategoryItemsSection({ categoryId }: Props) {
  const {
    items,
    loading: itemsLoading,
    error: itemsError,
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
  } = useCategoryItemsManager({ categoryId });

  if (itemsLoading) {
    return <div>Chargement...</div>;
  }

  if (itemsError) {
    return <div>Une erreur est survenue</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Items ({items.length})</CardTitle>
          <Button onClick={handleCreateItem} size="sm">
            <IconPlus className="size-4" />
            Ajouter un item
          </Button>
        </div>
      </CardHeader>
      <CardContent>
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
                  <TableCell colSpan={5} className="h-24 text-center">
                    Aucun item. Cliquez sur "Ajouter un item" pour commencer.
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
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
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {formatDuration(item.min_length, item.max_length)}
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
      </CardContent>

      {/* Item Form */}
      <CategoryItemForm
        open={itemFormOpen}
        onOpenChange={setItemFormOpen}
        categoryId={categoryId ?? ""}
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
    </Card>
  );
}

function formatDuration(min: number | null, max: number | null) {
  if (min && max) {
    return `${min}-${max} min`;
  } else if (min) {
    return `${min}+ min`;
  } else if (max) {
    return `≤${max} min`;
  } else {
    return "-";
  }
}
