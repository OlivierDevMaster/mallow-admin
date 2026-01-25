"use client";

import { IconChevronDown, IconLayoutColumns } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Table } from "@tanstack/react-table";
import { RequestStatus } from "@/features/category-requests/apis/requests";

interface TableToolbarProps<TData> {
  table: Table<TData>;
  status?: RequestStatus;
  onStatusChange: (status?: RequestStatus) => void;
}

export function TableToolbar<TData>({
  table,
  status,
  onStatusChange,
}: TableToolbarProps<TData>) {
  return (
    <div className="flex items-center justify-between">
      <Label htmlFor="view-selector" className="sr-only">
        Vue
      </Label>
      <Select
        defaultValue="all"
        value={status ?? "all"}
        onValueChange={(value) => onStatusChange(value as RequestStatus)}
      >
        <SelectTrigger
          className="flex w-fit @4xl/main:hidden"
          size="sm"
          id="view-selector"
        >
          <SelectValue placeholder="Sélectionner une vue" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Toutes les demandes</SelectItem>
          <SelectItem value="pending">En attente</SelectItem>
          <SelectItem value="approved">Approuvées</SelectItem>
          <SelectItem value="rejected">Rejetées</SelectItem>
        </SelectContent>
      </Select>
      <TabsList className="**:data-[slot=badge]:bg-muted-foreground/30 hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:px-1 @4xl/main:flex">
        <TabsTrigger value="all" onClick={() => onStatusChange(undefined)}>
          Toutes les demandes
        </TabsTrigger>
        <TabsTrigger value="pending" onClick={() => onStatusChange("pending")}>
          En attente <Badge variant="secondary">8</Badge>
        </TabsTrigger>
        <TabsTrigger
          value="approved"
          onClick={() => onStatusChange("approved")}
        >
          Approuvées <Badge variant="secondary">6</Badge>
        </TabsTrigger>
        <TabsTrigger
          value="rejected"
          onClick={() => onStatusChange("rejected")}
        >
          Rejetées
        </TabsTrigger>
      </TabsList>
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <IconLayoutColumns />
              <span className="hidden lg:inline">
                Personnaliser les colonnes
              </span>
              <span className="lg:hidden">Colonnes</span>
              <IconChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {table
              .getAllColumns()
              .filter(
                (column) =>
                  typeof column.accessorFn !== "undefined" &&
                  column.getCanHide()
              )
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
