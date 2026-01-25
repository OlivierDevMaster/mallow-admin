import { z } from "zod";

export const serviceCategoryRequestSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.string().nullable(),
  user_id: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type ServiceCategoryRequest = z.infer<typeof serviceCategoryRequestSchema>;
