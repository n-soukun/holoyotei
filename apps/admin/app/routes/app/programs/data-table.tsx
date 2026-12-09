"use client";

import {
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type PaginationState,
  type OnChangeFn,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  rowCount: number;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  columnFilters: ColumnFiltersState;
  onColumnFiltersChange: (columnFilters: ColumnFiltersState) => void;
  sorting: SortingState;
  onSortingChange: (sorting: SortingState) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  rowCount,
  pagination,
  onPaginationChange,
  columnFilters,
  onColumnFiltersChange,
  sorting,
  onSortingChange,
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

  const handleSortingChange: OnChangeFn<SortingState> = (updator) => {
    if (typeof updator === "function") {
      const newState = updator(sorting);
      onSortingChange(newState);
    } else {
      onSortingChange(updator);
    }
  };

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: handlePaginationChange,
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: handleSortingChange,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: handleColumnFiltersChange,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      pagination,
      sorting,
      columnFilters,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: rowCount,
  });

  // 1 ページ目に戻すのは onColumnFiltersChange（URL の更新）で行う
  const handleTitleFilterChange = (value: string) => {
    table.getColumn("title")?.setFilterValue(value);
  };

  return (
    <div>
      <div className="flex items-center py-4 gap-2">
        <Input
          placeholder="プログラム名で絞り込む..."
          defaultValue={
            (table.getColumn("title")?.getFilterValue() as string) ?? ""
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const value = (e.target as HTMLInputElement).value;
              handleTitleFilterChange(value);
            }
          }}
          className="max-w-sm"
        />
        <Select
          value={String(table.getColumn("status")?.getFilterValue())}
          onValueChange={(value) => {
            if (value === "undefined") {
              return table.getColumn("status")?.setFilterValue(undefined);
            }
            return table.getColumn("status")?.setFilterValue(value);
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="状態" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="undefined">全て</SelectItem>
            <SelectItem value="0">配信予定</SelectItem>
            <SelectItem value="1">配信中</SelectItem>
            <SelectItem value="2">配信終了</SelectItem>
          </SelectContent>
        </Select>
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
