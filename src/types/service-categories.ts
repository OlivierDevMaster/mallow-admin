import { z } from "zod";

export const serviceCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  status: z.enum(["pending", "approved", "rejected", "under_review"]),
  requestedBy: z.string(),
  requestedAt: z.string(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  category: z.string(),
  estimatedImpact: z.string(),
  reviewer: z.string(),
});

export type ServiceCategory = z.infer<typeof serviceCategorySchema>;

export const serviceCategoryStatusLabels = {
  pending: "En attente",
  approved: "Approuvé",
  rejected: "Rejeté",
  under_review: "En cours d'examen",
} as const;

export const serviceCategoryPriorityLabels = {
  low: "Faible",
  medium: "Moyen",
  high: "Élevé",
  urgent: "Urgent",
} as const;
