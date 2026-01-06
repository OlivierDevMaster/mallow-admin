import { z } from "zod";

export const teamMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(["admin", "moderator", "viewer"]),
  status: z.enum(["active", "inactive"]),
  avatar: z.string().optional(),
  createdAt: z.string(),
  lastLogin: z.string().optional(),
});

export type TeamMember = z.infer<typeof teamMemberSchema>;

export const createTeamMemberSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  role: z.enum(["admin", "moderator", "viewer"]),
  status: z.enum(["active", "inactive"]).default("active"),
});

export type CreateTeamMember = z.infer<typeof createTeamMemberSchema>;

export const updateTeamMemberSchema = createTeamMemberSchema.partial().extend({
  id: z.number(),
});

export type UpdateTeamMember = z.infer<typeof updateTeamMemberSchema>;

