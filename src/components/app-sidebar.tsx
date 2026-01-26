"use client";

import {
  IconDashboard,
  IconFilter,
  IconMailDown,
  IconReport,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePendingReportsCount } from "@/features/reports/hooks/use-paginated-reports";
import { usePendingRequestsCount } from "@/features/category-requests/hooks/queries";
import { useMemo } from "react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pendingReports = usePendingReportsCount();
  const pendingRequests = usePendingRequestsCount();

  const data = useMemo(
    () => ({
      user: {
        name: "shadcn",
        email: "m@example.com",
        avatar: "/avatars/shadcn.jpg",
      },
      navMain: [
        {
          title: "Tableau de bord",
          url: "/dashboard",
          icon: IconDashboard,
        },
        {
          title: "Signalements",
          url: "/dashboard/reports",
          icon: IconReport,
          badge:
            pendingReports > 0
              ? {
                  count: pendingReports,
                  variant: "destructive" as const,
                }
              : undefined,
        },
        {
          title: "Demandes",
          url: "/dashboard/requests",
          icon: IconMailDown,
          badge:
            pendingRequests > 0
              ? {
                  count: pendingRequests, // Count of "pending" status items
                  variant: "destructive" as const,
                }
              : undefined,
        },
        {
          title: "Filtres",
          url: "/dashboard/filters",
          icon: IconFilter,
        },
      ],
    }),
    [pendingReports, pendingRequests],
  );

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <span className="text-base font-semibold">Mallow</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
