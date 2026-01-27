import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getCurrentUser, GetCurrentUserResponse } from "../apis";

// Query Keys
export const userKeys = {
  all: ["user"] as const,
  current: () => [...userKeys.all, "current"] as const,
};

/**
 * Hook to fetch the current authenticated user
 */
export function useCurrentUser(
  options?: Omit<
    UseQueryOptions<GetCurrentUserResponse, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: userKeys.current(),
    queryFn: getCurrentUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}
