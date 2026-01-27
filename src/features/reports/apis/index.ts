import { Report, ReportUpdate, ReportWithRelations } from "@/types/models";

export interface GetReportsParams {
  status?: "pending" | "reviewed" | "resolved" | "rejected" | "all";
  reported_type?: string;
  limit?: number;
  offset?: number;
}

export interface GetReportsResponse {
  data: ReportWithRelations[];
  count: number;
}

/**
 * Fetch reports with optional filters and pagination
 */
export async function getReports(
  params: GetReportsParams = {},
): Promise<GetReportsResponse> {
  const searchParams = new URLSearchParams();

  if (params.status) {
    searchParams.set("status", params.status);
  }

  if (params.reported_type) {
    searchParams.set("reported_type", params.reported_type);
  }

  if (params.limit !== undefined) {
    searchParams.set("limit", params.limit.toString());
  }

  if (params.offset !== undefined) {
    searchParams.set("offset", params.offset.toString());
  }

  const url = `/api/reports?${searchParams.toString()}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch reports");
  }

  return response.json();
}

/**
 * Update an existing report
 */
export async function updateReport(
  id: string,
  data: ReportUpdate,
): Promise<{ data: Report }> {
  const response = await fetch(`/api/reports?id=${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to update report");
  }

  return response.json();
}

/**
 * Delete a report
 */
export async function deleteReport(id: string): Promise<{ message: string }> {
  const response = await fetch(`/api/reports?id=${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to delete report");
  }

  return response.json();
}
