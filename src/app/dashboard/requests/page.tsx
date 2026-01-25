"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ServiceRequestsTable } from "@/features/services";
import {
  useDeleteRequest,
  useRequests,
  useUpdateRequest,
} from "@/features/category-requests/hooks/queries";
import { ServiceCategoryRequestUpdate } from "@/types/models";
import { RequestStatus } from "@/features/category-requests/apis/requests";
import { useState } from "react";

export default function SignalementsPage() {
  const [status, setStatus] = useState<RequestStatus | undefined>();

  const { data, isLoading, error } = useRequests({
    status,
  });
  const updateRequestMutation = useUpdateRequest();
  const deleteRequestMutation = useDeleteRequest();

  const handleRequestUpdate = async (
    id: string,
    data: ServiceCategoryRequestUpdate
  ) => {
    return updateRequestMutation.mutateAsync({ id, payload: data });
  };

  const handleRequestDelete = async (id: string) => {
    return deleteRequestMutation.mutateAsync(id);
  };

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6">
      <div className="flex items-center justify-between px-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">
            Demandes de nouvelles catégories de services
          </h2>
          <p className="text-muted-foreground">
            Gérez les demandes de nouvelles catégories de services soumises par
            les salons partenaires
          </p>
        </div>
      </div>
      <div className="px-4">
        {error ? (
          <div className="text-center py-8 text-destructive">
            Oops! Une erreur est survenue.
          </div>
        ) : (
          <Card className="border-none shadow-sm rounded-3xl px-0">
            <CardContent>
              <ServiceRequestsTable
                isLoading={isLoading}
                data={data || []}
                onUpdate={handleRequestUpdate}
                onDelete={handleRequestDelete}
                status={status}
                onStatusChange={setStatus}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
