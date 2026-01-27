import { UserWithCustomer } from "@/repositories/users.repository";

export interface GetCurrentUserResponse {
  data: UserWithCustomer;
}

/**
 * Fetch the current authenticated user
 */
export async function getCurrentUser(): Promise<GetCurrentUserResponse> {
  const response = await fetch("/api/user", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch current user");
  }

  return response.json();
}
