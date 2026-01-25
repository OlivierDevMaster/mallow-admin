"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  MoreVertical,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Types
interface Report {
  id: string;
  user_id: string;
  reported_id: string;
  reported_type: string;
  reason: string;
  description: string | null;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  // Extended for display
  reporter_name: string;
  reported_name: string;
}

// Validation Schema
const updateReportSchema = z.object({
  status: z.enum(["pending", "reviewed", "resolved", "dismissed"]),
  admin_notes: z.string().optional(),
});

type UpdateReportFormValues = z.infer<typeof updateReportSchema>;

// Mock Data
const MOCK_REPORTS: Report[] = [
  {
    id: "1",
    user_id: "user-1",
    reported_id: "specialist-1",
    reported_type: "specialist",
    reason: "inappropriate_behavior",
    description:
      "The specialist was very rude and unprofessional during the appointment.",
    status: "pending",
    admin_notes: null,
    reviewed_by: null,
    reviewed_at: null,
    created_at: "2024-01-20T10:30:00Z",
    updated_at: "2024-01-20T10:30:00Z",
    reporter_name: "Marie Dupont",
    reported_name: "Sophie Martin",
  },
  {
    id: "2",
    user_id: "user-2",
    reported_id: "specialist-2",
    reported_type: "specialist",
    reason: "poor_quality",
    description:
      "The service quality was below expectations. Nails started chipping after 2 days.",
    status: "reviewed",
    admin_notes: "Contacted specialist for clarification.",
    reviewed_by: "admin-1",
    reviewed_at: "2024-01-21T14:20:00Z",
    created_at: "2024-01-19T15:45:00Z",
    updated_at: "2024-01-21T14:20:00Z",
    reporter_name: "Claire Bernard",
    reported_name: "Julie Rousseau",
  },
  {
    id: "3",
    user_id: "user-3",
    reported_id: "appointment-1",
    reported_type: "appointment",
    reason: "no_show",
    description: "Specialist didn't show up for the scheduled appointment.",
    status: "resolved",
    admin_notes: "Refund issued. Specialist warned.",
    reviewed_by: "admin-1",
    reviewed_at: "2024-01-22T09:15:00Z",
    created_at: "2024-01-18T18:00:00Z",
    updated_at: "2024-01-22T09:15:00Z",
    reporter_name: "Emma Laurent",
    reported_name: "Appointment #APT001",
  },
  {
    id: "4",
    user_id: "user-4",
    reported_id: "specialist-3",
    reported_type: "specialist",
    reason: "safety_concern",
    description: "Specialist didn't follow proper hygiene protocols.",
    status: "pending",
    admin_notes: null,
    reviewed_by: null,
    reviewed_at: null,
    created_at: "2024-01-23T11:20:00Z",
    updated_at: "2024-01-23T11:20:00Z",
    reporter_name: "Alice Moreau",
    reported_name: "Camille Dubois",
  },
  {
    id: "5",
    user_id: "user-5",
    reported_id: "specialist-4",
    reported_type: "specialist",
    reason: "cancellation_issue",
    description: "Last minute cancellation without proper notice.",
    status: "dismissed",
    admin_notes: "Specialist provided valid medical certificate.",
    reviewed_by: "admin-2",
    reviewed_at: "2024-01-24T16:30:00Z",
    created_at: "2024-01-22T08:10:00Z",
    updated_at: "2024-01-24T16:30:00Z",
    reporter_name: "Laura Petit",
    reported_name: "Isabelle Leroy",
  },
];

// Status Badge Component
const StatusBadge = ({ status }: { status: Report["status"] }) => {
  const variants = {
    pending: {
      icon: Clock,
      className: "bg-yellow-100 text-yellow-800",
      label: "En attente",
    },
    reviewed: {
      icon: AlertCircle,
      className: "bg-blue-100 text-blue-800",
      label: "Examiné",
    },
    resolved: {
      icon: CheckCircle,
      className: "bg-green-100 text-green-800",
      label: "Résolu",
    },
    dismissed: {
      icon: XCircle,
      className: "bg-gray-100 text-gray-800",
      label: "Rejeté",
    },
  };

  const { icon: Icon, className, label } = variants[status];

  return (
    <Badge variant="outline" className={className}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
};

export default function ReportsManagementPage() {
  const [reports, setReports] = React.useState<Report[]>(MOCK_REPORTS);
  const [selectedReport, setSelectedReport] = React.useState<Report | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [reportToDelete, setReportToDelete] = React.useState<string | null>(
    null,
  );
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;

  const form = useForm<UpdateReportFormValues>({
    resolver: zodResolver(updateReportSchema),
    defaultValues: {
      status: "pending",
      admin_notes: "",
    },
  });

  // Filter reports
  const filteredReports = React.useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.reporter_name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        report.reported_name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        report.reason.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, searchQuery, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const paginatedReports = React.useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredReports.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredReports, currentPage]);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  // Handle report selection
  const handleSelectReport = (report: Report) => {
    setSelectedReport(report);
    form.reset({
      status: report.status,
      admin_notes: report.admin_notes || "",
    });
  };

  // Handle form submission
  const onSubmit = (values: UpdateReportFormValues) => {
    if (!selectedReport) return;

    const updatedReports = reports.map((report) =>
      report.id === selectedReport.id
        ? {
            ...report,
            status: values.status,
            admin_notes: values.admin_notes || null,
            reviewed_by: "admin-1",
            reviewed_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }
        : report,
    );

    setReports(updatedReports);
    setSelectedReport(null);
  };

  // Handle delete
  const handleDelete = (reportId: string) => {
    setReportToDelete(reportId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (reportToDelete) {
      setReports(reports.filter((r) => r.id !== reportToDelete));
      if (selectedReport?.id === reportToDelete) {
        setSelectedReport(null);
      }
      setReportToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="reviewed">Examiné</SelectItem>
                <SelectItem value="resolved">Résolu</SelectItem>
                <SelectItem value="dismissed">Rejeté</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Signaleur</TableHead>
                  <TableHead>Signalé</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Raison</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Créé le</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedReports.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      Aucun signalement trouvé
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedReports.map((report) => (
                    <TableRow
                      key={report.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSelectReport(report)}
                    >
                      <TableCell className="font-medium">
                        {report.reporter_name}
                      </TableCell>
                      <TableCell>{report.reported_name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.reported_type}</Badge>
                      </TableCell>
                      <TableCell>{report.reason.replace(/_/g, " ")}</TableCell>
                      <TableCell>
                        <StatusBadge status={report.status} />
                      </TableCell>
                      <TableCell className="text-gray-700 text-sm">
                        {formatDate(report.created_at)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            asChild
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectReport(report);
                              }}
                            >
                              Voir les détails
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(report.id);
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-2 py-4">
              <div className="text-sm text-gray-700">
                Page {currentPage} sur {totalPages} ({filteredReports.length}{" "}
                signalement
                {filteredReports.length > 1 ? "s" : ""})
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Précédent
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Suivant
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Report Details Sheet */}
      <Sheet
        open={!!selectedReport}
        onOpenChange={(open) => !open && setSelectedReport(null)}
      >
        <SheetContent className="sm:max-w-[540px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Détails du Signalement</SheetTitle>
            <SheetDescription>
              Examiner et mettre à jour le statut du signalement
            </SheetDescription>
          </SheetHeader>
          {selectedReport && (
            <>
              <div className="mt-2 mb-8 space-y-6 px-4">
                {/* Report Information */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Signaleur
                    </h3>
                    <p className="mt-1">{selectedReport.reporter_name}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Signalé
                    </h3>
                    <p className="mt-1">{selectedReport.reported_name}</p>
                    <Badge variant="outline" className="mt-1">
                      {selectedReport.reported_type}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Raison
                    </h3>
                    <p className="mt-1">
                      {selectedReport.reason.replace(/_/g, " ")}
                    </p>
                  </div>

                  {selectedReport.description && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">
                        Description
                      </h3>
                      <p className="mt-1 text-sm">
                        {selectedReport.description}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">
                        Créé le
                      </h3>
                      <p className="mt-1 text-sm">
                        {formatDate(selectedReport.created_at)}
                      </p>
                    </div>
                    {selectedReport.reviewed_at && (
                      <div>
                        <h3 className="text-sm font-medium text-gray-700">
                          Examiné le
                        </h3>
                        <p className="mt-1 text-sm">
                          {formatDate(selectedReport.reviewed_at)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Update Form */}
                <form
                  id="update-report-form"
                  onSubmit={form.handleSubmit(onSubmit)}
                >
                  <FieldGroup>
                    <Controller
                      control={form.control}
                      name="status"
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="report-status">
                            Statut
                          </FieldLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <SelectTrigger id="report-status">
                              <SelectValue placeholder="Sélectionner un statut" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">
                                En attente
                              </SelectItem>
                              <SelectItem value="reviewed">Examiné</SelectItem>
                              <SelectItem value="resolved">Résolu</SelectItem>
                              <SelectItem value="dismissed">Rejeté</SelectItem>
                            </SelectContent>
                          </Select>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    <Controller
                      control={form.control}
                      name="admin_notes"
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="admin-notes">
                            Notes administrateur
                          </FieldLabel>
                          <Textarea
                            {...field}
                            id="admin-notes"
                            placeholder="Ajouter des notes sur ce signalement..."
                            className="resize-none"
                            rows={4}
                            aria-invalid={fieldState.invalid}
                          />
                          <FieldDescription>
                            Notes optionnelles pour référence interne
                          </FieldDescription>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </FieldGroup>

                  <div className="flex gap-2 pt-6">
                    <Button type="submit" className="flex-1">
                      Mettre à jour
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedReport(null)}
                    >
                      Annuler
                    </Button>
                  </div>
                </form>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Cela supprimera définitivement le
              signalement du système.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
