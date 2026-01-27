"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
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
import { Textarea } from "@/components/ui/textarea";
import { ReportWithRelations } from "@/types/models";
import { useUpdateReport } from "@/features/reports/hooks/queries";

type Props = {
  selectedReport: ReportWithRelations | null;
  setSelectedReport: (report: ReportWithRelations | null) => void;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
// Validation Schema
const updateReportSchema = z.object({
  status: z.enum(["pending", "reviewed", "resolved", "rejected"]),
  admin_notes: z.string().optional(),
});

type UpdateReportFormValues = z.infer<typeof updateReportSchema>;

export default function ReportDetailsSheet({
  selectedReport,
  setSelectedReport,
}: Props) {
  const updateMutation = useUpdateReport();

  const form = useForm<UpdateReportFormValues>({
    resolver: zodResolver(updateReportSchema),
    defaultValues: {
      status: "pending",
      admin_notes: "",
    },
  });

  const onSubmit = (values: UpdateReportFormValues) => {
    if (!selectedReport) return;

    try {
      updateMutation.mutateAsync({
        id: selectedReport.id,
        data: {
          status: values.status,
          admin_notes: values.admin_notes,
        },
      });
      setSelectedReport(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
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
                  <p className="mt-1">
                    {selectedReport.sender.customer
                      ? `${selectedReport.sender.customer.first_name} ${selectedReport.sender.customer.last_name}`
                      : selectedReport.sender.user_name || "Utilisateur"}
                  </p>
                  {selectedReport.sender.customer && (
                    <p className="mt-1 text-sm text-gray-500">
                      {selectedReport.sender.customer.email}
                    </p>
                  )}
                  <Badge variant="outline" className="mt-1">
                    {selectedReport.sender.role}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700">Signalé</h3>
                  <p className="mt-1">
                    {selectedReport.reported_entity
                      ? selectedReport.reported_entity.name || selectedReport.reported_entity.type
                      : "Non trouvé"}
                  </p>
                  <Badge variant="outline" className="mt-1">
                    {selectedReport.reported_type}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700">Raison</h3>
                  <p className="mt-1">
                    {selectedReport.reason.replace(/_/g, " ")}
                  </p>
                </div>

                {selectedReport.description && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Description
                    </h3>
                    <p className="mt-1 text-sm">{selectedReport.description}</p>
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
                        <FieldLabel htmlFor="report-status">Statut</FieldLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger id="report-status">
                            <SelectValue placeholder="Sélectionner un statut" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">En attente</SelectItem>
                            <SelectItem value="reviewed">Examiné</SelectItem>
                            <SelectItem value="resolved">Résolu</SelectItem>
                            <SelectItem value="rejected">Rejeté</SelectItem>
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
  );
}
