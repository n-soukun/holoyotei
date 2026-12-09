"use client";

import type { AdminChannelResponse } from "@holoyotei/worker/internal-api";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Link } from "react-router";

export const channelColumns: ColumnDef<AdminChannelResponse>[] = [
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
    accessorKey: "title",
    header: "チャンネル名",
  },
  {
    accessorKey: "platform",
    header: "プラットフォーム",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const channel = row.original;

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
                navigator.clipboard.writeText(channel.id.toString())
              }
            >
              IDをコピー
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <Link
              to={`/app/talents/${channel.talentId}/channels/${channel.id}`}
            >
              <DropdownMenuItem>詳細を表示</DropdownMenuItem>
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
