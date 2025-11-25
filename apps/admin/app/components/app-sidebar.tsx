"use client";

import * as React from "react";

import LogoURL from "~/assets/logo.png";

import { ListVideo, Star, Users } from "lucide-react";

import { NavMain } from "~/components/nav-main";
import { NavUser } from "~/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "~/components/ui/sidebar";
import { Link } from "react-router";

// This is sample data.
const data = {
  navMain: [
    {
      title: "タレント",
      url: "/app/talents",
      icon: Star,
      isActive: true,
      items: [
        {
          title: "タレント一覧",
          url: "/app/talents",
        },
        {
          title: "新規作成",
          url: "/app/talents/create",
        },
      ],
    },
    {
      title: "プログラム",
      url: "/app/programs",
      icon: ListVideo,
      isActive: true,
      items: [
        {
          title: "プログラム一覧",
          url: "/app/programs",
        },
      ],
    },
    {
      title: "ユーザー管理",
      url: "/app/users",
      icon: Users,
      isActive: true,
      items: [
        {
          title: "ユーザー一覧",
          url: "/app/users",
        },
      ],
    },
  ],
};

export interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}

export function AppSidebar({ ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link to="/app" className="flex items-center gap-2">
                <img src={LogoURL} alt="holoyotei Admin" className="h-5 w-5" />
                <span className="text-base font-semibold">holoyotei Admin</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={props.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
