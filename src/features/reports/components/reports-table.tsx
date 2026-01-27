import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Report, ReportWithRelations } from "@/types/models";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  EyeIcon,
  MoreVertical,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
    rejected: {
      icon: XCircle,
      className: "bg-gray-100 text-gray-800",
      label: "Rejeté",
    },
  };

  const {
    icon: Icon,
    className,
    label,
  } = variants[status as keyof typeof variants];

  return (
    <Badge variant="outline" className={className}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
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

type Props = {
  reports: ReportWithRelations[];
  totalRecords: number;
  handleSelectReport: (report: ReportWithRelations) => void;
  handleDeleteReport: (reportId: string) => void;
};

export default function ReportsTable({
  reports,
  totalRecords,
  handleSelectReport,
  handleDeleteReport,
}: Props) {
  return (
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
        {totalRecords === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-8">
              Aucun signalement trouvé
            </TableCell>
          </TableRow>
        ) : (
          reports.map((report) => (
            <TableRow
              key={report.id}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSelectReport(report)}
            >
              <TableCell className="font-medium">
                {report.sender.customer
                  ? `${report.sender.customer.first_name} ${report.sender.customer.last_name}`
                  : report.sender.user_name || "Utilisateur"}
              </TableCell>
              <TableCell>
                {report.reported_entity
                  ? report.reported_entity.name || report.reported_entity.type
                  : "Non trouvé"}
              </TableCell>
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
                      <EyeIcon className="w-4 h-4 mr-2" />
                      Détails
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteReport(report.id);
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
  );
}
