import { NextResponse, type NextRequest } from "next/server";
import {
  getReports,
  updateReport,
  deleteReport,
  type GetReportsParams,
} from "@/repositories/reports.repository";
import type { ReportUpdate } from "@/types/models";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const params: GetReportsParams = {};

    const status = searchParams.get("status");
    if (status && status !== "all") {
      params.status = status;
    }

    const reportedType = searchParams.get("reported_type");
    if (reportedType) {
      params.reported_type = reportedType;
    }

    const limit = searchParams.get("limit");
    if (limit) {
      const limitNum = parseInt(limit, 10);
      if (!isNaN(limitNum) && limitNum > 0) {
        params.limit = limitNum;
      }
    }

    const offset = searchParams.get("offset");
    if (offset) {
      const offsetNum = parseInt(offset, 10);
      if (!isNaN(offsetNum) && offsetNum >= 0) {
        params.offset = offsetNum;
      }
    }

    const result = await getReports(params);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Error fetching reports:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Report ID is required" },
        { status: 400 },
      );
    }

    const body = (await request.json()) as ReportUpdate;

    const data = await updateReport(id, body);

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error updating report:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Report ID is required" },
        { status: 400 },
      );
    }

    await deleteReport(id);

    return NextResponse.json(
      { message: "Report deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error deleting report:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    );
  }
}
