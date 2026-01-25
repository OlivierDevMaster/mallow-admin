"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ServiceCategoryRequest } from "../types";

interface RequestSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: ServiceCategoryRequest | null;
  isEditMode: boolean;
  onEditModeChange: (editMode: boolean) => void;
  onUpdate: (item: ServiceCategoryRequest) => void;
}

export function RequestSheet({
  open,
  onOpenChange,
  item,
  isEditMode,
  onEditModeChange,
  onUpdate,
}: RequestSheetProps) {
  const [name, setName] = React.useState(item?.name || "");
  const [description, setDescription] = React.useState(item?.description || "");
  const [status, setStatus] = React.useState(item?.status || "pending");

  React.useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description || "");
      setStatus(item.status || "pending");
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (item) {
      const updatedItem: ServiceCategoryRequest = {
        ...item,
        name,
        description: description || null,
        status: status || null,
      };
      onUpdate(updatedItem);
    }
  };

  if (!item) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            {isEditMode ? "Modifier la demande" : "Détails de la demande"}
          </SheetTitle>
          <SheetDescription>
            {isEditMode
              ? "Modifiez les informations de la demande de catégorie de service"
              : "Détails de la demande de catégorie de service"}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 py-4 px-4">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3">
              <Label htmlFor="name">Nom de la catégorie</Label>
              {isEditMode ? (
                <Input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              ) : (
                <div className="text-sm py-2 px-3 rounded-md border bg-muted">
                  {item.name}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="description">Description</Label>
              {isEditMode ? (
                <textarea
                  id="description"
                  name="description"
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Aucune description"
                />
              ) : (
                <div className="text-sm py-2 px-3 rounded-md border bg-muted min-h-[80px]">
                  {item.description || "Aucune description"}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="status">Statut</Label>
              {isEditMode ? (
                <Select
                  name="status"
                  value={status}
                  onValueChange={setStatus}
                >
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="Sélectionner un statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="approved">Approuvé</SelectItem>
                    <SelectItem value="rejected">Rejeté</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm py-2 px-3 rounded-md border bg-muted">
                  {item.status === "pending"
                    ? "En attente"
                    : item.status === "approved"
                      ? "Approuvé"
                      : item.status === "rejected"
                        ? "Rejeté"
                        : item.status || "Non défini"}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="user_id">ID Utilisateur</Label>
              <div className="text-sm py-2 px-3 rounded-md border bg-muted">
                {item.user_id}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="created_at">Date de création</Label>
                <div className="text-sm py-2 px-3 rounded-md border bg-muted">
                  {new Date(item.created_at).toLocaleString("fr-FR")}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="updated_at">Dernière mise à jour</Label>
                <div className="text-sm py-2 px-3 rounded-md border bg-muted">
                  {new Date(item.updated_at).toLocaleString("fr-FR")}
                </div>
              </div>
            </div>
            {isEditMode && (
              <SheetFooter>
                <Button type="submit">Mettre à jour</Button>
                <SheetClose asChild>
                  <Button type="button" variant="outline">
                    Annuler
                  </Button>
                </SheetClose>
              </SheetFooter>
            )}
          </form>
          {!isEditMode && (
            <SheetFooter>
              <Button onClick={() => onEditModeChange(true)}>Modifier</Button>
              <SheetClose asChild>
                <Button variant="outline">Fermer</Button>
              </SheetClose>
            </SheetFooter>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
