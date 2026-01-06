import { createClient } from "@/lib/supabase/server";
import type {
  ServiceCategoryItem,
  ServiceCategoryItemInsert,
  ServiceCategoryItemUpdate,
} from "@/types/models";

export async function getServiceCategoryItems(params?: {
  serviceId?: string;
  subcategoryId?: string;
  limit?: number;
  offset?: number;
}): Promise<{ data: ServiceCategoryItem[]; count: number }> {
  const supabase = await createClient();
  let query = supabase
    .from("service_category_item")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (params?.serviceId) {
    query = query.eq("service_id", params.serviceId);
  }

  if (params?.subcategoryId) {
    query = query.eq("subcategory_id", params.subcategoryId);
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
    data: (data as ServiceCategoryItem[]) || [],
    count: count ?? 0,
  };
}

export async function getServiceCategoryItemById(
  id: string
): Promise<ServiceCategoryItem | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("service_category_item")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error(error.message);
  }

  return data as ServiceCategoryItem;
}

export async function createServiceCategoryItem(
  data: ServiceCategoryItemInsert
): Promise<ServiceCategoryItem> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("service_category_item")
    .insert(data)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as ServiceCategoryItem;
}

export async function updateServiceCategoryItem(
  id: string,
  data: ServiceCategoryItemUpdate
): Promise<ServiceCategoryItem> {
  const supabase = await createClient();
  const { data: result, error } = await supabase
    .from("service_category_item")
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

  return result as ServiceCategoryItem;
}

export async function deleteServiceCategoryItem(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("service_category_item")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

