import { NextResponse, type NextRequest } from "next/server";
import * as usecase from "@/usecases/metrics.usecase";

export async function GET(request: NextRequest) {
  try {
    const metrics = await usecase.getMetrics();

    return NextResponse.json(
      {
        data: metrics,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching metrics:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
