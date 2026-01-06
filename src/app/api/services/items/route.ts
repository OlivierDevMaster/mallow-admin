import { NextResponse, type NextRequest } from "next/server";
import type {
  ServiceCategoryItemInsert,
  ServiceCategoryItemUpdate,
} from "@/types/models";
import * as repository from "@/repositories/service-category-items.repository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const serviceId = searchParams.get("service_id");
    const subcategoryId = searchParams.get("subcategory_id");
    const limit = searchParams.get("limit");
    const offset = searchParams.get("offset");

    const params = {
      serviceId: serviceId || undefined,
      subcategoryId: subcategoryId || undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    };

    const result = await repository.getServiceCategoryItems(params);

    return NextResponse.json(
      {
        data: result.data,
        count: result.count,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching service category items:", error);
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
    const body = (await request.json()) as ServiceCategoryItemInsert;

    const data = await repository.createServiceCategoryItem(body);

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error("Error creating service category item:", error);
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
        { error: "Service category item ID is required" },
        { status: 400 }
      );
    }

    const body = (await request.json()) as ServiceCategoryItemUpdate;

    const data = await repository.updateServiceCategoryItem(id, body);

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error updating service category item:", error);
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
        { error: "Service category item ID is required" },
        { status: 400 }
      );
    }

    await repository.deleteServiceCategoryItem(id);

    return NextResponse.json(
      { message: "Service category item deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting service category item:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 400 }
    );
  }
}
