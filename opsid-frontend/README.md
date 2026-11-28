add the featchur 

1. mud megic 




"use client";

import {
  Bell,
  CircleUserRound,
  LogOut,
  Moon,
} from "lucide-react";

import { SidebarTrigger } from "@/shared/ui/sidebar";
import { SearchForm } from "@/componenets/layout/search-form";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] w-full items-center gap-5 border-b border-[#E5EAF3] bg-white px-6">

      {/* Left: Sidebar Toggle + Search */}
      <div className="flex min-w-0 flex-1 items-center gap-5">

        <SidebarTrigger className="shrink-0 text-[#64748B]" />

        {/* Search */}
        <div className="w-full max-w-[480px]">
          <SearchForm />
        </div>

      </div>

      {/* Right: Actions + Profile */}
      <div className="ml-auto flex shrink-0 items-center gap-3">

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-10 items-center justify-center rounded-xl border border-[#DCE4F2] bg-white text-[#334155] transition hover:bg-[#F5F8FD]"
        >
          <Bell className="size-[17px]" />

          <span className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-[#FFE7EB] text-[10px] font-bold text-[#E5485D]">
            3
          </span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          aria-label="Toggle theme"
          className="flex size-10 items-center justify-center rounded-xl border border-[#DCE4F2] bg-white text-[#334155] transition hover:bg-[#F5F8FD]"
        >
          <Moon className="size-[17px]" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-2.5 pl-1">

          <div className="flex size-9 items-center justify-center rounded-full bg-[#1764F5] text-xs font-bold text-white">
            AD
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-[13px] font-bold text-[#101936]">
              Admin
            </span>

            <span className="mt-1 text-[11px] font-medium text-[#64748B]">
              Super Admin
            </span>
          </div>

        </div>

      </div>
    </header>
  );
}





















import * as React from "react"

import { SearchForm } from "@/componenets/layout/search-form"
import { VersionSwitcher } from "@/componenets/layout/version-switcher"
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
} from "@/shared/ui/sidebar"

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        {
          title: "Installation",
          url: "#",
        },
        {
          title: "Project Structure",
          url: "#",
        },
      ],
    },
    {
      title: "Build Your Application",
      url: "#",
      items: [
        {
          title: "Routing",
          url: "#",
        },
        {
          title: "Data Fetching",
          url: "#",
          isActive: true,
        },
        {
          title: "Rendering",
          url: "#",
        },
        {
          title: "Caching",
          url: "#",
        },
        {
          title: "Styling",
          url: "#",
        },
        {
          title: "Optimizing",
          url: "#",
        },
        {
          title: "Configuring",
          url: "#",
        },
        {
          title: "Testing",
          url: "#",
        },
        {
          title: "Authentication",
          url: "#",
        },
        {
          title: "Deploying",
          url: "#",
        },
        {
          title: "Upgrading",
          url: "#",
        },
        {
          title: "Examples",
          url: "#",
        },
      ],
    },
    {
      title: "API Reference",
      url: "#",
      items: [
        {
          title: "Components",
          url: "#",
        },
        {
          title: "File Conventions",
          url: "#",
        },
        {
          title: "Functions",
          url: "#",
        },
        {
          title: "next.config.js Options",
          url: "#",
        },
        {
          title: "CLI",
          url: "#",
        },
        {
          title: "Edge Runtime",
          url: "#",
        },
      ],
    },
    {
      title: "Architecture",
      url: "#",
      items: [
        {
          title: "Accessibility",
          url: "#",
        },
        {
          title: "Fast Refresh",
          url: "#",
        },
        {
          title: "Next.js Compiler",
          url: "#",
        },
        {
          title: "Supported Browsers",
          url: "#",
        },
        {
          title: "Turbopack",
          url: "#",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={item.isActive}>
                      <a href={item.url}>{item.title}</a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}


   

              <path
                d="M 600 30 C 530 120, 570 260, 600 340"
                stroke="#2563EB"
                strokeWidth="4"
              />

              <path
                d="M 20 465 C 150 430, 300 480, 420 500 S 550 515, 600 460"
                stroke="#60A5FA"
                strokeWidth="5"
              />
            </svg>

          </div>