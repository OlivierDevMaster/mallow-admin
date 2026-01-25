import { NextResponse, type NextRequest } from "next/server";
import type {
  CategoryItemInsert,
  CategoryItemUpdate,
} from "@/repositories/category-items.repository";
import * as repository from "@/repositories/category-items.repository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("category_id");
    const limit = searchParams.get("limit");
    const offset = searchParams.get("offset");

    const params = {
      categoryId: categoryId || undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    };

    const result = await repository.getCategoryItems(params);

    return NextResponse.json(
      {
        data: result.data,
        count: result.count,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching category items:", error);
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
    const body: CategoryItemInsert = await request.json();
    const result = await repository.createCategoryItem(body);

    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error("Error creating category item:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const body: CategoryItemUpdate = await request.json();
    const result = await repository.updateCategoryItem(id, body);

    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error("Error updating category item:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    await repository.deleteCategoryItem(id);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting category item:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
