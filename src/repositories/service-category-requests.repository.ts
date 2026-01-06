import { createServiceRoleClient } from "@/lib/supabase/server";
import type {
  ServiceCategoryRequest,
  ServiceCategoryRequestInsert,
  ServiceCategoryRequestUpdate,
} from "@/types/models";

export async function getServiceCategoryRequests(params?: {
  status?: string;
  limit?: number;
  offset?: number;
}): Promise<{ data: ServiceCategoryRequest[]; count: number }> {
  const supabase = createServiceRoleClient();
  let query = supabase
    .from("service_category_requests")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (params?.status) {
    query = query.eq("status", params.status);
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
    data: (data as ServiceCategoryRequest[]) || [],
    count: count ?? 0,
  };
}

export async function getServiceCategoryRequestById(
  id: string
): Promise<ServiceCategoryRequest | null> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("service_category_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error(error.message);
  }

  return data as ServiceCategoryRequest;
}

export async function createServiceCategoryRequest(
  data: ServiceCategoryRequestInsert
): Promise<ServiceCategoryRequest> {
  const supabase = createServiceRoleClient();
  const { data: result, error } = await supabase
    .from("service_category_requests")
    .insert(data)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as ServiceCategoryRequest;
}

export async function updateServiceCategoryRequest(
  id: string,
  data: ServiceCategoryRequestUpdate
): Promise<ServiceCategoryRequest> {
  const supabase = createServiceRoleClient();
  const { data: result, error } = await supabase
    .from("service_category_requests")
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

  return result as ServiceCategoryRequest;
}

export async function deleteServiceCategoryRequest(id: string): Promise<void> {
  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("service_category_requests")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

