"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import {
  TeamMember,
  CreateTeamMember,
  createTeamMemberSchema,
} from "@/types/teams";

type TeamMemberFormData = Omit<CreateTeamMember, "status"> & {
  status: "active" | "inactive";
};

interface TeamMemberFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateTeamMember) => void;
  member?: TeamMember | null;
  title: string;
  description: string;
}

export function TeamMemberForm({
  open,
  onOpenChange,
  onSubmit,
  member,
  title,
  description,
}: TeamMemberFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<TeamMemberFormData>({
    resolver: zodResolver(createTeamMemberSchema) as any,
    defaultValues: {
      name: member?.name || "",
      email: member?.email || "",
      role: member?.role || "viewer",
      status: member?.status || "active",
    },
  });

  const handleSubmit = async (data: TeamMemberFormData) => {
    setIsLoading(true);
    try {
      await onSubmit(data);
      form.reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form id="team-member-form" onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="team-member-form-name">
                    Nom complet
                  </FieldLabel>
                  <Input
                    {...field}
                    id="team-member-form-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Jean Dupont"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="team-member-form-email">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="team-member-form-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="jean.dupont@mallow.com"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="team-member-form-role">Rôle</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectTrigger id="team-member-form-role">
                      <SelectValue placeholder="Sélectionner un rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrateur</SelectItem>
                      <SelectItem value="moderator">Modérateur</SelectItem>
                      <SelectItem value="viewer">Observateur</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="team-member-form-status">
                    Statut
                  </FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectTrigger id="team-member-form-status">
                      <SelectValue placeholder="Sélectionner un statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="inactive">Inactif</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Annuler
          </Button>
          <Button type="submit" form="team-member-form" disabled={isLoading}>
            {isLoading ? "Enregistrement..." : "Enregistrer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
