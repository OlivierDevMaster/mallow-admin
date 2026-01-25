"use client";

import type { CategoryItem } from "@/repositories/category-items.repository";

export async function fetchCategoryItems(
  categoryId: string
): Promise<CategoryItem[]> {
  const response = await fetch(
    `/api/categories/items?category_id=${categoryId}`
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data || [];
}

export async function createCategoryItem(
  categoryId: string,
  data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }
): Promise<CategoryItem> {
  const response = await fetch("/api/categories/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...data,
      category_id: categoryId,
    }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function updateCategoryItem(
  id: string,
  data: {
    name: string;
    description: string | null;
    color_hex: string | null;
    min_length: number | null;
    max_length: number | null;
  }
): Promise<CategoryItem> {
  const response = await fetch(`/api/categories/items?id=${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function deleteCategoryItem(id: string): Promise<void> {
  const response = await fetch(`/api/categories/items?id=${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.error);
  }
}
