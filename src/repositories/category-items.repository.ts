import { createClient } from "@/lib/supabase/server";
import type { Tables, TablesInsert, TablesUpdate } from "@/lib/supabase/schema";

export type CategoryItem = Tables<"category_items">;
export type CategoryItemInsert = TablesInsert<"category_items">;
export type CategoryItemUpdate = TablesUpdate<"category_items">;

export async function getCategoryItems(params?: {
  categoryId?: string;
  limit?: number;
  offset?: number;
}): Promise<{ data: CategoryItem[]; count: number }> {
  const supabase = await createClient();
  let query = supabase
    .from("category_items")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (params?.categoryId) {
    query = query.eq("category_id", params.categoryId);
  }

  if (params?.limit) {
    query = query.limit(params.limit);
  }

  if (params?.offset !== undefined) {
    const limit = params.limit || 10;
    query = query.range(params.offset, params.offset + limit - 1);
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return {
    data: (data as CategoryItem[]) || [],
    count: count ?? 0,
  };
}

export async function getCategoryItemById(
  id: string
): Promise<CategoryItem | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("category_items")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error(error.message);
  }

  return data as CategoryItem;
}

export async function createCategoryItem(
  data: CategoryItemInsert
): Promise<CategoryItem> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("category_items")
    .insert(data)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as CategoryItem;
}

export async function updateCategoryItem(
  id: string,
  data: CategoryItemUpdate
): Promise<CategoryItem> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("category_items")
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as CategoryItem;
}

export async function deleteCategoryItem(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("category_items").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
