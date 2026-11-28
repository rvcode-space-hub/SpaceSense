"use client";

import * as React from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";

import {VersionSwitcher} from "@/components/layout/version-switcher";

import {
  LayoutDashboard,
  ClipboardCheck,
  ListTodo,
  Users,
  Package,
  ClipboardList,
  ShoppingCart,
  Truck,
  Building2,
  Wrench,
  History,
  Zap,
  Snowflake,
  Thermometer,
  Network,
  MessageSquare,
  Star,
  BarChart3,
  Brain,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/shared/ui/sidebar";

// Workspace data
const data = {
  versions: ["Okhla NSIC", "GK-II"],
};

// Sidebar navigation
const navigation = [
  {
    title: "Workspace",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Daily Checklist",
        url: "/daily-checklist",
        icon: ClipboardCheck,
      },
      {
        title: "Task Management",
        url: "/task-management",
        icon: ListTodo,
      },
      {
        title: "Staff Performance",
        url: "/staff-performance",
        icon: Users,
      },
    ],
  },
  {
    title: "Inventory",
    items: [
      {
        title: "Items",
        url: "/items",
        icon: Package,
      },
      {
        title: "Stock Register",
        url: "/stock-register",
        icon: ClipboardList,
      },
      {
        title: "Purchases",
        url: "/purchases",
        icon: ShoppingCart,
      },
      {
        title: "Suppliers",
        url: "/suppliers",
        icon: Truck,
      },
    ],
  },
  {
    title: "Assets & Maintenance",
    items: [
      {
        title: "Asset Register",
        url: "/asset-register",
        icon: Building2,
      },
      {
        title: "Maintenance Schedule",
        url: "/maintenance-schedule",
        icon: Wrench,
      },
      {
        title: "Service History",
        url: "/service-history",
        icon: History,
      },
    ],
  },
  {
    title: "Energy & Environment",
    items: [
      {
        title: "Energy Analytics",
        url: "/energy-analytics",
        icon: Zap,
      },
      {
        title: "AC Monitoring",
        url: "/ac-monitoring",
        icon: Snowflake,
      },
      {
        title: "Temperature",
        url: "/temperature",
        icon: Thermometer,
      },
      {
        title: "Network Monitoring",
        url: "/network-monitoring",
        icon: Network,
      },
    ],
  },
  {
    title: "Client Experience",
    items: [
      {
        title: "QR Feedback",
        url: "/qr-feedback",
        icon: MessageSquare,
      },
      {
        title: "Satisfaction Reports",
        url: "/satisfaction-reports",
        icon: Star,
      },
    ],
  },
  {
    title: "Reports & System",
    items: [
      {
        title: "Reports & Analytics",
        url: "/reports-analytics",
        icon: BarChart3,
      },
      {
        title: "AI Insights",
        url: "/ai-insights",
        icon: Brain,
      },
      {
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
];

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar
      {...props}
      className="border-r border-[#26395B] bg-[#101D3B] text-white"
    >
      {/* Sidebar Header */}
      <SidebarHeader className="gap-3 border-b border-[#26395B] px-4 py-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#1E4FA3] text-xl font-bold text-white">
            ◇
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-[16px] font-bold tracking-tight text-white">
              SpaceNest
            </span>

            <span className="text-[12px] font-semibold text-[#6FA8FF]">
              OpsIQ
            </span>
          </div>
        </div>

        {/* Workspace Switcher */}
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="gap-1 bg-[#101D3B] px-3 py-3">
        {navigation.map((group) => (
          <SidebarGroup key={group.title} className="py-1">
            <SidebarGroupLabel className="mb-1 px-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7F91B1]">
              {group.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon;

                  const isActive =
                    pathname === item.url ||
                    pathname.startsWith(`${item.url}/`);

                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        render={<Link href={item.url} />}
                        isActive={isActive}
                        tooltip={item.title}
                        className={`
                          mb-0.5 min-h-9 rounded-lg px-3
                          text-[13px] font-medium transition-all
                          ${
                            isActive
                              ? "bg-[#1E4FA3] text-white shadow-sm hover:bg-[#245DBB] hover:text-white"
                              : "text-[#B5C2D9] hover:bg-[#1A2D4E] hover:text-white"
                          }
                        `}
                      >
                        <Icon className="size-[17px] shrink-0" />

                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
