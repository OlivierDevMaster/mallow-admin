import { createServiceRoleClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = createServiceRoleClient();
    const searchParams = request.nextUrl.searchParams;

    // Get query parameters
    const timeRange = searchParams.get("timeRange") || "90d";
    const specialistId = searchParams.get("specialistId");
    const instituteId = searchParams.get("instituteId");

    // Calculate date range
    const now = new Date();
    const startDate = new Date();

    switch (timeRange) {
      case "7d":
        startDate.setDate(now.getDate() - 7);
        break;
      case "30d":
        startDate.setDate(now.getDate() - 30);
        break;
      case "90d":
      default:
        startDate.setDate(now.getDate() - 90);
        break;
    }

    // Build query
    let query = supabase
      .from("appointments")
      .select("*")
      .gte("appointment_date", startDate.toISOString())
      .lte("appointment_date", now.toISOString())
      .order("appointment_date", { ascending: true });

    // Apply filters
    if (specialistId) {
      query = query.eq("specialist_id", specialistId);
    }

    if (instituteId) {
      query = query.eq("institute_id", instituteId);
    }

    const { data: appointments, error } = await query;

    if (error) {
      console.error("Error fetching appointments:", error);
      return NextResponse.json(
        { error: "Failed to fetch appointments" },
        { status: 500 },
      );
    }

    // Transform data for the chart
    const chartData = transformToChartData(appointments || [], timeRange);

    return NextResponse.json({
      success: true,
      data: chartData,
      total: appointments?.length || 0,
      timeRange,
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

function transformToChartData(
  appointments: any[],
  timeRange: string,
): { date: string; value: number }[] {
  // Group appointments by date
  const grouped = appointments.reduce(
    (acc, appointment) => {
      const date = new Date(appointment.appointment_date)
        .toISOString()
        .split("T")[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  // Generate complete date range
  const now = new Date();
  const startDate = new Date();

  switch (timeRange) {
    case "7d":
      startDate.setDate(now.getDate() - 7);
      break;
    case "30d":
      startDate.setDate(now.getDate() - 30);
      break;
    case "90d":
    default:
      startDate.setDate(now.getDate() - 90);
      break;
  }

  const chartData: { date: string; value: number }[] = [];
  const currentDate = new Date(startDate);

  while (currentDate <= now) {
    const dateStr = currentDate.toISOString().split("T")[0];
    chartData.push({
      date: dateStr,
      value: grouped[dateStr] || 0,
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return chartData;
}
