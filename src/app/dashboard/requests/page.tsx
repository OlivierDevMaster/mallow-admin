"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { ServiceRequestsTable } from "@/features/services";
import type { ServiceCategoryRequest } from "@/features/services/types";

async function fetchRequests(params?: {
  status?: string;
  limit?: number;
  offset?: number;
}): Promise<ServiceCategoryRequest[]> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set("status", params.status);
  if (params?.limit) searchParams.set("limit", params.limit.toString());
  if (params?.offset) searchParams.set("offset", params.offset.toString());

  const url = `/api/requests${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
  const response = await fetch(url);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.data || [];
}

export default function SignalementsPage() {
  const [requests, setRequests] = React.useState<ServiceCategoryRequest[]>([]);
  const [loading, setLoading] = React.useState(true);

  const loadRequests = React.useCallback(async () => {
    try {
      const data = await fetchRequests();
      setRequests(data);
    } catch (error) {
      console.error("Error loading requests:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleRequestUpdate = React.useCallback(
    async (id: string, data: { name?: string; description?: string | null; status?: string }) => {
      try {
        const response = await fetch(`/api/requests?id=${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        await loadRequests(); // Reload to get fresh data
        return result.data;
      } catch (error) {
        console.error("Error updating request:", error);
        throw error;
      }
    },
    [loadRequests]
  );

  const handleRequestDelete = React.useCallback(
    async (id: string) => {
      try {
        const response = await fetch(`/api/requests?id=${id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.error);
        }
        await loadRequests(); // Reload to get fresh data
      } catch (error) {
        console.error("Error deleting request:", error);
        throw error;
      }
    },
    [loadRequests]
  );

  if (loading) {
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
          <div className="text-center py-8">Chargement...</div>
        </div>
      </div>
    );
  }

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
        <Card className="border-none shadow-sm rounded-3xl px-0">
          <CardContent>
            <ServiceRequestsTable
              data={requests}
              onUpdate={handleRequestUpdate}
              onDelete={handleRequestDelete}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
