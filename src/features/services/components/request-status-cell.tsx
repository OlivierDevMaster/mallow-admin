"use client";

import { IconCircleCheckFilled, IconLoader } from "@tabler/icons-react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ServiceCategoryRequest } from "../types";

interface RequestStatusCellProps {
  status: ServiceCategoryRequest["status"];
}

export function RequestStatusCell({ status }: RequestStatusCellProps) {
  let icon;
  let label;

  if (status === "approved") {
    icon = <IconCircleCheckFilled className="fill-green-500 dark:fill-green-400" />;
    label = "Approuvé";
  } else if (status === "rejected") {
    icon = <X className="fill-red-500 dark:fill-red-400" />;
    label = "Rejeté";
  } else if (status === "pending") {
    icon = <IconLoader className="animate-spin" />;
    label = "En attente";
  } else {
    icon = <IconLoader />;
    label = status || "Non défini";
  }

  return (
    <Badge variant="outline" className="text-muted-foreground px-1.5">
      {icon}
      {label}
    </Badge>
  );
}
