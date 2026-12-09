"use client";

import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type OnChangeFn,
  type PaginationState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

import { Input } from "~/components/ui/input";

import { DataTablePagination } from "~/components/data-table-pagination";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  rowCount: number;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  columnFilters: ColumnFiltersState;
  onColumnFiltersChange: (columnFilters: ColumnFiltersState) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  rowCount,
  pagination,
  onPaginationChange,
  columnFilters,
  onColumnFiltersChange,
}: DataTableProps<TData, TValue>) {
  const handlePaginationChange: OnChangeFn<PaginationState> = (updator) => {
    if (typeof updator === "function") {
      const newState = updator(pagination);
      onPaginationChange(newState);
    } else {
      onPaginationChange(updator);
    }
  };

  const handleColumnFiltersChange: OnChangeFn<ColumnFiltersState> = (
    updator
  ) => {
    if (typeof updator === "function") {
      const newState = updator(columnFilters);
      onColumnFiltersChange(newState);
    } else {
      onColumnFiltersChange(updator);
    }
  };

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: handlePaginationChange,
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: handleColumnFiltersChange,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      pagination: pagination,
      columnFilters,
    },
    manualPagination: true,
    manualFiltering: true,
    rowCount: rowCount,
  });

  // 1 ページ目に戻すのは onColumnFiltersChange（URL の更新）で行う
  const handleNameJpFilterChange = (value: string) => {
    table.getColumn("nameJp")?.setFilterValue(value);
  };

  return (
    <div>
      <div className="flex items-center py-4">
        <Input
          placeholder="タレント名で絞り込む..."
          defaultValue={
            (table.getColumn("nameJp")?.getFilterValue() as string) ?? ""
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const value = (e.target as HTMLInputElement).value;
              handleNameJpFilterChange(value);
            }
          }}
          className="max-w-sm"
        />
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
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
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="mt-2">
        <DataTablePagination table={table} />
      </div>
    </div>
  );
}
