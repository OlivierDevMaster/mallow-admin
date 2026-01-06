import type { Metrics } from "@/types/models";
import * as repository from "@/repositories/metrics.repository";

function calculateChangePercentage(
  current: number,
  previous: number
): number {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  return ((current - previous) / previous) * 100;
}

export async function getMetrics(): Promise<Metrics> {
  const data = await repository.getMetricsData();

  const bookingsChangePercentage = calculateChangePercentage(
    data.currentBookings,
    data.previousBookings
  );

  const institutesChangePercentage = calculateChangePercentage(
    data.currentInstitutes,
    data.previousInstitutes
  );

  const clientsChangePercentage = calculateChangePercentage(
    data.currentClients,
    data.previousClients
  );

  const revenuesChangePercentage = calculateChangePercentage(
    data.currentRevenues,
    data.previousRevenues
  );

  return {
    bookings: {
      value: data.currentBookings,
      changePercentage: bookingsChangePercentage,
    },
    institutes: {
      value: data.currentInstitutes,
      changePercentage: institutesChangePercentage,
    },
    clients: {
      value: data.currentClients,
      changePercentage: clientsChangePercentage,
    },
    revenues: {
      value: data.currentRevenues,
      changePercentage: revenuesChangePercentage,
    },
  };
}

