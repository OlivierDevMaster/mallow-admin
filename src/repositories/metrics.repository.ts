import { createServiceRoleClient } from "@/lib/supabase/server";

interface MetricsData {
  currentBookings: number;
  previousBookings: number;
  currentInstitutes: number;
  previousInstitutes: number;
  currentClients: number;
  previousClients: number;
  currentRevenues: number;
  previousRevenues: number;
}

export async function getMetricsData(): Promise<MetricsData> {
  const supabase = createServiceRoleClient();
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const previousMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

  // Get current month bookings count
  const { count: currentBookings } = await supabase
    .from("appointments")
    .select("*", { count: "exact", head: true })
    .gte("created_at", currentMonthStart.toISOString());

  // Get previous month bookings count
  const { count: previousBookings } = await supabase
    .from("appointments")
    .select("*", { count: "exact", head: true })
    .gte("created_at", previousMonthStart.toISOString())
    .lte("created_at", previousMonthEnd.toISOString());

  // Get current month institutes count
  const { count: currentInstitutes } = await supabase
    .from("institutes")
    .select("*", { count: "exact", head: true })
    .gte("created_at", currentMonthStart.toISOString());

  // Get previous month institutes count
  const { count: previousInstitutes } = await supabase
    .from("institutes")
    .select("*", { count: "exact", head: true })
    .gte("created_at", previousMonthStart.toISOString())
    .lte("created_at", previousMonthEnd.toISOString());

  // Get current month clients count
  const { count: currentClients } = await supabase
    .from("customers")
    .select("*", { count: "exact", head: true })
    .gte("created_at", currentMonthStart.toISOString());

  // Get previous month clients count
  const { count: previousClients } = await supabase
    .from("customers")
    .select("*", { count: "exact", head: true })
    .gte("created_at", previousMonthStart.toISOString())
    .lte("created_at", previousMonthEnd.toISOString());

  // Get current month revenues (sum of final_price from appointments)
  const { data: currentRevenuesData } = await supabase
    .from("appointments")
    .select("final_price")
    .gte("created_at", currentMonthStart.toISOString());

  const currentRevenues =
    currentRevenuesData?.reduce(
      (sum, appointment) => sum + (appointment.final_price || 0),
      0
    ) || 0;

  // Get previous month revenues
  const { data: previousRevenuesData } = await supabase
    .from("appointments")
    .select("final_price")
    .gte("created_at", previousMonthStart.toISOString())
    .lte("created_at", previousMonthEnd.toISOString());

  const previousRevenues =
    previousRevenuesData?.reduce(
      (sum, appointment) => sum + (appointment.final_price || 0),
      0
    ) || 0;

  return {
    currentBookings: currentBookings || 0,
    previousBookings: previousBookings || 0,
    currentInstitutes: currentInstitutes || 0,
    previousInstitutes: previousInstitutes || 0,
    currentClients: currentClients || 0,
    previousClients: previousClients || 0,
    currentRevenues,
    previousRevenues,
  };
}

