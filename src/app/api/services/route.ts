import { NextResponse, type NextRequest } from "next/server";
import type {
  ServiceCategoryInsert,
  ServiceCategoryUpdate,
} from "@/types/models";
import * as repository from "@/repositories/service-categories.repository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    // If ID is provided, return single category
    if (id) {
      const category = await repository.getServiceCategoryById(id);
      if (!category) {
        return NextResponse.json(
          { error: "Service category not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ data: category }, { status: 200 });
    }

    // Otherwise, return list of categories
    const limit = searchParams.get("limit");
    const offset = searchParams.get("offset");

    const params = {
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    };

    const result = await repository.getServiceCategories(params);

    return NextResponse.json(
      {
        data: result.data,
        count: result.count,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching service categories:", error);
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
    const body = (await request.json()) as ServiceCategoryInsert;

    const data = await repository.createServiceCategory(body);

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    console.error("Error creating service category:", error);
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
        { error: "Service category ID is required" },
        { status: 400 }
      );
    }

    const body = (await request.json()) as ServiceCategoryUpdate;

    const data = await repository.updateServiceCategory(id, body);

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error updating service category:", error);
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
        { error: "Service category ID is required" },
        { status: 400 }
      );
    }

    await repository.deleteServiceCategory(id);

    return NextResponse.json(
      { message: "Service category deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting service category:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 400 }
    );
  }
}
