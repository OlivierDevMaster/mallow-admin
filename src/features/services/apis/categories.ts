"use client";

import { ServiceCategory } from "@/types/models";

// API functions
export async function fetchCategories(): Promise<ServiceCategory[]> {
  const response = await fetch("/api/services");
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data || [];
}

export async function fetchCategory(id: string): Promise<ServiceCategory> {
  const response = await fetch(`/api/services?id=${id}`);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function createCategory(data: {
  name: string;
  description: string | null;
}): Promise<ServiceCategory> {
  const response = await fetch("/api/services", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function updateCategory(
  id: string,
  data: { name: string; description: string | null }
): Promise<ServiceCategory> {
  const response = await fetch(`/api/services?id=${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data;
}

export async function deleteCategory(id: string): Promise<void> {
  const response = await fetch(`/api/services?id=${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.error);
  }
}
