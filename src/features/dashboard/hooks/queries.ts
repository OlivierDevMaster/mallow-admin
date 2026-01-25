import { useQuery } from "@tanstack/react-query";
import { getMetrics } from "../apis/metrics";

export function useGetMetrics() {
  return useQuery({
    queryKey: ["metrics"],
    queryFn: getMetrics,
  });
}
