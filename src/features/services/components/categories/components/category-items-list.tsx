"use client";

import * as React from "react";
import {
  IconDotsVertical,
  IconPlus,
  IconTrash,
  IconPencil,
  IconChevronDown,
  IconChevronRight,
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
import { CategoryItemForm } from "./category-item-form";
import { DeleteCategoryItemDialog } from "./delete-category-item-dialog";
import type { CategoryItem } from "../types";

interface CategoryItemsListProps {
  categoryId: string;
  categoryName: string;
  items: CategoryItem[];
  onUpdate: (
    id: string,
    data: {
      name: string;
      description: string | null;
      color_hex: string | null;
      min_length: number | null;
      max_length: number | null;
    }
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onCreate: (data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }) => Promise<void>;
}

export function CategoryItemsList({
  categoryId,
  categoryName,
  items,
  onUpdate,
  onDelete,
  onCreate,
}: CategoryItemsListProps) {
  const [expanded, setExpanded] = React.useState(true);
  const [formOpen, setFormOpen] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<CategoryItem | null>(
    null
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [itemToDelete, setItemToDelete] = React.useState<CategoryItem | null>(
    null
  );

  const handleEdit = (item: CategoryItem) => {
    setSelectedItem(item);
    setFormOpen(true);
  };

  const handleDelete = (item: CategoryItem) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedItem(null);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }) => {
    if (selectedItem) {
      await onUpdate(selectedItem.id, data);
    } else {
      await onCreate(data);
    }
    setSelectedItem(null);
  };

  const handleDeleteConfirm = async () => {
    if (itemToDelete) {
      await onDelete(itemToDelete.id);
      setItemToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? (
                  <IconChevronDown className="size-4" />
                ) : (
                  <IconChevronRight className="size-4" />
                )}
              </Button>
              <CardTitle>Items de "{categoryName}"</CardTitle>
            </div>
            <Button onClick={handleCreate} size="sm">
              <IconPlus className="size-4" />
              Ajouter un item
            </Button>
          </div>
        </CardHeader>
        {expanded && (
          <CardContent>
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
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <IconPencil className="mr-2 size-4" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => handleDelete(item)}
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
        )}
      </Card>

      <CategoryItemForm
        open={formOpen}
        onOpenChange={setFormOpen}
        categoryId={categoryId}
        item={selectedItem}
        onSubmit={handleFormSubmit}
      />

      <DeleteCategoryItemDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        item={itemToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
}
