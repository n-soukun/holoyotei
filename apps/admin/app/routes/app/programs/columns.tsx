"use client";

import type { AdminProgramResponse } from "@holoyotei/worker/internal-api";

import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Link } from "react-router";
import { formatDateTime } from "~/lib/utils";

export const columns: ColumnDef<AdminProgramResponse>[] = [
  {
    accessorKey: "title",
    header: "タイトル",
  },
  {
    accessorKey: "scheduledStartTime",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          開始予定時刻
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    sortingFn: "text",
    cell: ({ row }) => {
      const scheduledStartTime = row.getValue<string>("scheduledStartTime");
      return formatDateTime(scheduledStartTime);
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          状態
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    filterFn: "equalsString",
    cell: ({ row }) => {
      const status = row.getValue<number>("status");
      return status === 1 ? (
        <Badge variant="destructive">配信中</Badge>
      ) : status === 2 ? (
        <Badge variant="outline">配信終了</Badge>
      ) : (
        <Badge>配信予定</Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const program = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">メニューを開く</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>操作</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(program.id.toString())
              }
            >
              プログラムIDをコピー
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <Link to={`/app/talents/${program.talentId}`}>
              <DropdownMenuItem>タレントを表示</DropdownMenuItem>
            </Link>
            <Link to={`/app/programs/${program.id}`}>
              <DropdownMenuItem>詳細を表示</DropdownMenuItem>
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
