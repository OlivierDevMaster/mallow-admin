"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import type { CategoryItem } from "../types";

interface CategoryItemFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categoryId: string;
  item: CategoryItem | null;
  onSubmit: (data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }) => void;
}

export function CategoryItemForm({
  open,
  onOpenChange,
  categoryId,
  item,
  onSubmit,
}: CategoryItemFormProps) {
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [colorHex, setColorHex] = React.useState("");
  const [minLength, setMinLength] = React.useState("");
  const [maxLength, setMaxLength] = React.useState("");

  React.useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description || "");
      setColorHex(item.color_hex || "");
      setMinLength(item.min_length?.toString() || "");
      setMaxLength(item.max_length?.toString() || "");
    } else {
      setName("");
      setDescription("");
      setColorHex("");
      setMinLength("");
      setMaxLength("");
    }
  }, [item, open]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      name,
      description: description || null,
      color_hex: colorHex || null,
      min_length: minLength ? parseFloat(minLength) : null,
      max_length: maxLength ? parseFloat(maxLength) : null,
    });
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            {item ? "Modifier l'item" : "Créer un item"}
          </SheetTitle>
          <SheetDescription>
            {item
              ? "Modifiez les informations de l'item de catégorie"
              : "Créez un nouvel item pour cette catégorie"}
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4 px-4">
          <div className="flex flex-col gap-3">
            <Label htmlFor="name">Nom de l'item *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ex: Manucure classique"
            />
          </div>
          <div className="flex flex-col gap-3">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description de l'item..."
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="color_hex">Couleur (hex)</Label>
              <div className="flex gap-2">
                <Input
                  id="color_hex"
                  type="color"
                  value={colorHex || "#000000"}
                  onChange={(e) => setColorHex(e.target.value)}
                  className="h-10 w-20"
                />
                <Input
                  value={colorHex}
                  onChange={(e) => setColorHex(e.target.value)}
                  placeholder="#000000"
                  pattern="^#[0-9A-Fa-f]{6}$"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="min_length">Durée min (minutes)</Label>
              <Input
                id="min_length"
                type="number"
                value={minLength}
                onChange={(e) => setMinLength(e.target.value)}
                placeholder="30"
                min="0"
                step="1"
              />
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="max_length">Durée max (minutes)</Label>
              <Input
                id="max_length"
                type="number"
                value={maxLength}
                onChange={(e) => setMaxLength(e.target.value)}
                placeholder="60"
                min="0"
                step="1"
              />
            </div>
          </div>
          <SheetFooter>
            <Button type="submit">{item ? "Mettre à jour" : "Créer"}</Button>
            <SheetClose asChild>
              <Button type="button" variant="outline">
                Annuler
              </Button>
            </SheetClose>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
