import { createClient } from "@/lib/supabase/server";
import type {
  ServiceCategory,
  ServiceCategoryInsert,
  ServiceCategoryUpdate,
} from "@/types/models";

export async function getServiceCategories(params?: {
  limit?: number;
  offset?: number;
}): Promise<{ data: ServiceCategory[]; count: number }> {
  const supabase = await createClient();
  let query = supabase
    .from("service_categories")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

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
    data: (data as ServiceCategory[]) || [],
    count: count ?? 0,
  };
}

export async function getServiceCategoryById(
  id: string
): Promise<ServiceCategory | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("service_categories")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error(error.message);
  }

  return data as ServiceCategory;
}

export async function createServiceCategory(
  data: ServiceCategoryInsert
): Promise<ServiceCategory> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("service_categories")
    .insert(data)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as ServiceCategory;
}

export async function updateServiceCategory(
  id: string,
  data: ServiceCategoryUpdate
): Promise<ServiceCategory> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("service_categories")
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

  return result as ServiceCategory;
}

export async function deleteServiceCategory(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("service_categories")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

