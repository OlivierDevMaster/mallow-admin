import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from "@tanstack/react-query";
import {
  deleteReport,
  getReports,
  GetReportsParams,
  GetReportsResponse,
  updateReport,
} from "../apis";
import { Report, ReportUpdate } from "@/types/models";

// Query Keys
export const reportsKeys = {
  all: ["reports"] as const,
  lists: () => [...reportsKeys.all, "list"] as const,
  list: (params: GetReportsParams) => [...reportsKeys.lists(), params] as const,
  detail: (id: string) => [...reportsKeys.all, "detail", id] as const,
};

/**
 * Hook to fetch reports with optional filters and pagination
 */
export function useReports(
  params: GetReportsParams = {},
  options?: Omit<
    UseQueryOptions<GetReportsResponse, Error>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: reportsKeys.list(params),
    queryFn: () => getReports(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

/**
 * Hook to update an existing report
 */
export function useUpdateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ReportUpdate }) =>
      updateReport(id, data),
    onSuccess: (result, variables) => {
      // Invalidate all report lists
      queryClient.invalidateQueries({ queryKey: reportsKeys.lists() });
      // Invalidate the specific report detail if we have it
      queryClient.invalidateQueries({
        queryKey: reportsKeys.detail(variables.id),
      });
    },
  });
}

/**
 * Hook to delete a report
 */
export function useDeleteReport(
  options?: UseMutationOptions<{ message: string }, Error, string>,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteReport,
    onSuccess: (result, reportId) => {
      // Invalidate all report lists
      queryClient.invalidateQueries({ queryKey: reportsKeys.lists() });
      // Remove the specific report from cache
      queryClient.removeQueries({ queryKey: reportsKeys.detail(reportId) });
    },
    ...options,
  });
}

/**
 * Hook for optimistic updates - useful for better UX
 */
export function useOptimisticUpdateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ReportUpdate }) =>
      updateReport(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: reportsKeys.lists() });

      // Snapshot the previous value
      const previousReports = queryClient.getQueriesData({
        queryKey: reportsKeys.lists(),
      });

      // Optimistically update to the new value
      queryClient.setQueriesData<GetReportsResponse>(
        { queryKey: reportsKeys.lists() },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((report) =>
              (report as unknown as Report).id === id
                ? {
                    ...report,
                    ...data,
                    updated_at: new Date().toISOString(),
                  }
                : report,
            ),
          };
        },
      );

      // Return context with snapshot
      return { previousReports };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousReports) {
        context.previousReports.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: reportsKeys.lists() });
    },
  });
}
