import { NextResponse, type NextRequest } from "next/server";
import type {
  ServiceCategoryRequestInsert,
  ServiceCategoryRequestUpdate,
} from "@/types/models";
import * as repository from "@/repositories/service-category-requests.repository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = searchParams.get("limit");
    const offset = searchParams.get("offset");

    const params = {
      status: status || undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    };

    const result = await repository.getServiceCategoryRequests(params);

    return NextResponse.json(
      {
        data: result.data,
        count: result.count,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching service category requests:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ServiceCategoryRequestInsert;

    const data = await repository.createServiceCategoryRequest(body);

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error("Error creating service category request:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Service category request ID is required" },
        { status: 400 }
      );
    }

    const body = (await request.json()) as ServiceCategoryRequestUpdate;

    const data = await repository.updateServiceCategoryRequest(id, body);

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error updating service category request:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Service category request ID is required" },
        { status: 400 }
      );
    }

    await repository.deleteServiceCategoryRequest(id);

    return NextResponse.json(
      { message: "Service category request deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting service category request:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 400 }
    );
  }
}
