import { z } from "zod";

export const serviceCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const categoryItemSchema = z.object({
  id: z.string(),
  category_id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  color_hex: z.string().nullable(),
  min_length: z.number().nullable(),
  max_length: z.number().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

// Note: service_category_item is a junction table linking services to category_items
// It's not directly managed in this feature, but defined here for reference

export const serviceCategoryItemSchema = z.object({
  id: z.string(),
  service_id: z.string(),
  subcategory_id: z.string(),
  additional_price: z.number().nullable(),
  additional_time: z.number().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type ServiceCategory = z.infer<typeof serviceCategorySchema>;
export type CategoryItem = z.infer<typeof categoryItemSchema>;
export type ServiceCategoryItem = z.infer<typeof serviceCategoryItemSchema>;
