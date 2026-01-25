import {
  ServiceCategoryRequest,
  ServiceCategoryRequestInsert,
  ServiceCategoryRequestUpdate,
} from "@/types/models";

export type RequestStatus = "pending" | "approved" | "rejected";

export type GetRequestsParams = {
  status?: RequestStatus;
  limit?: number;
  offset?: number;
};

export async function fetchRequests(
  params?: GetRequestsParams
): Promise<ServiceCategoryRequest[]> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set("status", params.status);
  if (params?.limit) searchParams.set("limit", params.limit.toString());
  if (params?.offset) searchParams.set("offset", params.offset.toString());

  console.log("calling...");

  const url = `/api/requests${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;
  const response = await fetch(url);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data || [];
}

export async function updateRequest(
  id: string,
  data: ServiceCategoryRequestUpdate
) {
  const response = await fetch(`/api/requests?id=${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function deleteRequest(id: string) {
  const response = await fetch(`/api/requests?id=${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.error);
  }
}
