import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteRequest,
  fetchRequests,
  GetRequestsParams,
  updateRequest,
} from "../apis/requests";
import { ServiceCategoryRequestUpdate } from "@/types/models";

const queryKeys = {
  all: ["service-category-requests"] as const,
};

export function useRequests(params: GetRequestsParams) {
  return useQuery({
    queryKey: [...queryKeys.all, params],
    queryFn: () => fetchRequests(params),
  });
}

export function usePendingRequestsCount() {
  const { data } = useRequests({
    status: "pending",
    limit: 1,
    offset: 0,
  });

  return data?.length || 0;
}

export function useUpdateRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: {
      id: string;
      payload: ServiceCategoryRequestUpdate;
    }) => updateRequest(params.id, params.payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.all });
    },
  });
}

export function useDeleteRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.all });
    },
  });
}
