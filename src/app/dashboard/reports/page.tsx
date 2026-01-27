"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ReportDetailsSheet from "@/features/category-requests/components/report-details-sheet";
import { ReportWithRelations } from "@/types/models";
import { GetReportsParams } from "@/features/reports/apis";
import { usePaginatedReports } from "@/features/reports/hooks/use-paginated-reports";
import DeleteReportsDialog from "@/features/reports/components/delete-reports-dialog";
import ReportsTable from "@/features/reports/components/reports-table";
import ReportPagination from "@/features/reports/components/report-pagination";

export default function ReportsManagementPage() {
  const [selectedReport, setSelectedReport] = React.useState<ReportWithRelations | null>(
    null,
  );

  const {
    currentPage,
    setCurrentPage,
    totalPages,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    reports,
    isLoading,
    error,
    totalRecords,
  } = usePaginatedReports();

  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [reportToDelete, setReportToDelete] = React.useState<string | null>(
    null,
  );

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  // Handle report selection
  const handleSelectReport = (report: ReportWithRelations) => {
    setSelectedReport(report);
  };

  // Handle delete
  const handleDelete = (reportId: string) => {
    setReportToDelete(reportId);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Gestion des Signalements</h1>
        <p className="text-gray-700">
          Examiner et gérer les signalements des utilisateurs
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-[9px] h-4 w-4 text-gray-700" />
                <Input
                  placeholder="Rechercher des signalements..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(value as GetReportsParams["status"])
              }
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="reviewed">Examiné</SelectItem>
                <SelectItem value="resolved">Résolu</SelectItem>
                <SelectItem value="rejected">Rejeté</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <ReportsTable
              reports={reports}
              totalRecords={totalRecords}
              handleSelectReport={handleSelectReport}
              handleDeleteReport={handleDelete}
            />
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <ReportPagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalRecords={totalRecords}
              setCurrentPage={setCurrentPage}
            />
          )}
        </CardContent>
      </Card>

      {/* Report Details Sheet */}
      <ReportDetailsSheet
        selectedReport={selectedReport}
        setSelectedReport={(r) => setSelectedReport(r)}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteReportsDialog
        open={deleteDialogOpen}
        setOpen={setDeleteDialogOpen}
        reportId={reportToDelete || undefined}
      />
    </div>
  );
}
