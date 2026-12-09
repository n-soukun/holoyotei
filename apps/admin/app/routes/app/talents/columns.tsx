"use client";

import type { AdminTalentResponse } from "@holoyotei/worker/internal-api";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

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

export const columns: ColumnDef<AdminTalentResponse>[] = [
  {
    accessorKey: "icon",
    header: () => <div className="text-center w-10">アイコン</div>,
    cell: ({ row }) => {
      const iconUrl = row.getValue<string>("icon");
      return (
        <img
          src={iconUrl}
          alt="Talent Icon"
          className="h-10 w-10 rounded-md object-cover"
        />
      );
    },
  },
  {
    accessorKey: "nameJp",
    header: "名前",
  },
  {
    accessorKey: "isGroup",
    header: "分類",
    cell: ({ row }) => {
      const isGroup = row.getValue<boolean>("isGroup");
      return isGroup ? <Badge>グループ</Badge> : <Badge>タレント</Badge>;
    },
  },
  {
    accessorKey: "isGraduated",
    header: "状態",
    cell: ({ row }) => {
      const isGraduated = row.getValue<boolean>("isGraduated");
      return isGraduated ? (
        <Badge variant="destructive">卒業</Badge>
      ) : (
        <Badge>活動中</Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const talent = row.original;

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
                navigator.clipboard.writeText(talent.id.toString())
              }
            >
              タレントIDをコピー
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <Link to={`/app/talents/${talent.id}`}>
              <DropdownMenuItem>詳細を表示</DropdownMenuItem>
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
