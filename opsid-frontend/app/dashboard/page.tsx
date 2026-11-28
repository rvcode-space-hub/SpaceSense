"use client";

import {AppSidebar} from "@/components/layout/Sidebar";
import {SearchForm} from "@/components/layout/search-form";
import {Bell, LogOut, Moon} from "lucide-react";
import {SectionCards} from "@/components/layout/section-cards";
import {ChartAreaInteractive} from "@/components/charts/chart-area-interactive";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/shared/ui/sidebar";

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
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
            <button
              type="button"
              title="Logout"
              className="rounded-md p-1.5 text-[#9BAAC5] transition hover:bg-[#26395B] hover:text-white"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">
          <div>
            <SectionCards />
          </div>
          <div className="pt-6">
            <ChartAreaInteractive />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
