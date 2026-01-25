import { Metrics } from "@/types/models";

export async function getMetrics() {
  const res = await fetch("/api/metrics");
  if (!res.ok) {
    throw new Error("Failed to fetch metrics");
  }
  const json = await res.json();

  return json.data as Metrics;
}
