import { Metrics } from "@/types/models";

export async function getMetrics() {
  const res = await fetch("/api/metrics");
  if (!res.ok) {
    throw new Error("Failed to fetch metrics");
  }
  const json = await res.json();

  return json.data as Metrics;
}

// lib/api/appointments.ts
export type AppointmentHistoryParams = {
  timeRange?: "7d" | "30d" | "90d";
  specialistId?: string;
  instituteId?: string;
};

export type AppointmentHistoryResponse = {
  success: boolean;
  data: {
    date: string;
    mobile: number;
  }[];
  total: number;
  timeRange: string;
};

export async function getAppointmentsHistory(
  params: AppointmentHistoryParams = {},
): Promise<AppointmentHistoryResponse> {
  const searchParams = new URLSearchParams();

  if (params.timeRange) {
    searchParams.set("timeRange", params.timeRange);
  }

  if (params.specialistId) {
    searchParams.set("specialistId", params.specialistId);
  }

  if (params.instituteId) {
    searchParams.set("instituteId", params.instituteId);
  }

  const url = `/api/metrics/booking-history?${searchParams.toString()}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch appointments history: ${response.statusText}`,
    );
  }

  return response.json();
}
