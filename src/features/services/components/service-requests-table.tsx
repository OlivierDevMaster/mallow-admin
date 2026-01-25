"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { toast } from "sonner";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent } from "@/components/ui/tabs";

import { DragHandle } from "./drag-handle";
import { RequestNameCell } from "./request-name-cell";
import { RequestStatusCell } from "./request-status-cell";
import { RequestActionsMenu } from "./request-actions-menu";
import { RequestSheet } from "./request-sheet";
import { DeleteRequestDialog } from "./delete-request-dialog";
import { DraggableRow } from "./draggable-row";
import { TablePagination } from "./table-pagination";
import { TableToolbar } from "./table-toolbar";
import type { ServiceCategoryRequest } from "../types";

interface ServiceRequestsTableProps {
  data: ServiceCategoryRequest[];
  onUpdate?: (id: string, data: { name?: string; description?: string | null; status?: string }) => Promise<ServiceCategoryRequest>;
  onDelete?: (id: string) => Promise<void>;
}

export function ServiceRequestsTable({
  data: initialData,
  onUpdate,
  onDelete,
}: ServiceRequestsTableProps) {
  const [data, setData] = React.useState(() => initialData);
  
  // Sync data with initialData prop
  React.useEffect(() => {
    setData(initialData);
  }, [initialData]);
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [selectedItem, setSelectedItem] =
    React.useState<ServiceCategoryRequest | null>(null);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [itemToDelete, setItemToDelete] =
    React.useState<ServiceCategoryRequest | null>(null);
  const sortableId = React.useId();
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const dataIds = React.useMemo<UniqueIdentifier[]>(
    () => data?.map(({ id }) => id) || [],
    [data]
  );

  const handleOpenSheet = React.useCallback(
    (item: ServiceCategoryRequest, editMode = false) => {
      setSelectedItem(item);
      setIsEditMode(editMode);
      setSheetOpen(true);
    },
    []
  );

  const handleOpenDeleteDialog = React.useCallback(
    (item: ServiceCategoryRequest) => {
      setItemToDelete(item);
      setDeleteDialogOpen(true);
    },
    []
  );

  const handleDeleteConfirm = React.useCallback(async () => {
    if (itemToDelete) {
      try {
        if (onDelete) {
          await onDelete(itemToDelete.id);
        } else {
          setData((prevData) =>
            prevData.filter((item) => item.id !== itemToDelete.id)
          );
        }
        toast.success("Demande supprimée avec succès");
        setDeleteDialogOpen(false);
        setItemToDelete(null);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Erreur lors de la suppression de la demande"
        );
      }
    }
  }, [itemToDelete, onDelete]);

  const handleUpdate = React.useCallback(
    async (updatedItem: ServiceCategoryRequest) => {
      try {
        if (onUpdate && selectedItem) {
          await onUpdate(selectedItem.id, {
            name: updatedItem.name,
            description: updatedItem.description,
            status: updatedItem.status || undefined,
          });
        } else {
          setData((prevData) =>
            prevData.map((item) =>
              item.id === updatedItem.id ? updatedItem : item
            )
          );
        }
        toast.success("Demande mise à jour avec succès");
        setIsEditMode(false);
        setSheetOpen(false);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Erreur lors de la mise à jour de la demande"
        );
      }
    },
    [onUpdate, selectedItem]
  );

  const columns: ColumnDef<ServiceCategoryRequest>[] = React.useMemo(
    () => [
      {
        id: "drag",
        header: () => null,
        cell: ({ row }) => <DragHandle id={row.original.id} />,
      },
      {
        id: "select",
        header: ({ table }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() && "indeterminate")
              }
              onCheckedChange={(value) =>
                table.toggleAllPageRowsSelected(!!value)
              }
              aria-label="Select all"
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
            />
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "name",
        header: "Nom de la catégorie",
        cell: ({ row }) => (
          <RequestNameCell
            item={row.original}
            onView={(item) => handleOpenSheet(item, false)}
          />
        ),
        enableHiding: false,
      },
      {
        accessorKey: "description",
        header: "Description",
        cell: ({ row }) => (
          <div className="max-w-md">
            <p className="text-sm text-muted-foreground truncate">
              {row.original.description || "Aucune description"}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Statut",
        cell: ({ row }) => <RequestStatusCell status={row.original.status} />,
      },
      {
        accessorKey: "user_id",
        header: "Utilisateur",
        cell: ({ row }) => (
          <div className="text-sm text-muted-foreground">
            {row.original.user_id.slice(0, 8)}...
          </div>
        ),
      },
      {
        accessorKey: "created_at",
        header: "Date de création",
        cell: ({ row }) => (
          <div className="text-sm text-muted-foreground">
            {new Date(row.original.created_at).toLocaleDateString("fr-FR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </div>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <RequestActionsMenu
            item={row.original}
            onEdit={(item) => handleOpenSheet(item, true)}
            onDelete={handleOpenDeleteDialog}
          />
        ),
      },
    ],
    [handleOpenSheet, handleOpenDeleteDialog]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id);
        const newIndex = dataIds.indexOf(over.id);
        return arrayMove(data, oldIndex, newIndex);
      });
    }
  }

  return (
    <Tabs
      defaultValue="outline"
      className="w-full flex-col justify-start gap-6"
    >
      <TableToolbar table={table} />
      <TabsContent
        value="outline"
        className="relative flex flex-col gap-4 overflow-auto"
      >
        <div className="overflow-hidden rounded-lg border">
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
            id={sortableId}
          >
            <Table>
              <TableHeader className="bg-muted sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id} colSpan={header.colSpan}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody className="**:data-[slot=table-cell]:first:w-8">
                {table.getRowModel().rows?.length ? (
                  <SortableContext
                    items={dataIds}
                    strategy={verticalListSortingStrategy}
                  >
                    {table.getRowModel().rows.map((row) => (
                      <DraggableRow key={row.id} row={row} />
                    ))}
                  </SortableContext>
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      Aucun résultat.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </DndContext>
        </div>
        <TablePagination table={table} />
      </TabsContent>
      <TabsContent value="analytics" className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent value="performance" className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent value="documents" className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>

      <RequestSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        item={selectedItem}
        isEditMode={isEditMode}
        onEditModeChange={setIsEditMode}
        onUpdate={handleUpdate}
      />

      <DeleteRequestDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        item={itemToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </Tabs>
  );
}
