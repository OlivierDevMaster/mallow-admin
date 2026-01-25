import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import {
  AppointmentHistoryParams,
  AppointmentHistoryResponse,
  getAppointmentsHistory,
  getMetrics,
} from "../apis/metrics";

export function useGetMetrics() {
  return useQuery({
    queryKey: ["metrics"],
    queryFn: getMetrics,
  });
}

export function useAppointmentsHistory(
  params: AppointmentHistoryParams = {},
  options?: Omit<
    UseQueryOptions<AppointmentHistoryResponse, Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: ["appointmentsHistory", params],
    queryFn: () => getAppointmentsHistory(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}
