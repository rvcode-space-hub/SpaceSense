
"use client";

import * as React from "react";
import {
  Check,
  ChevronsUpDown,
  Building2,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/shared/ui/sidebar";

export function VersionSwitcher({
  versions,
  defaultVersion,
}: {
  versions: string[];
  defaultVersion: string;
}) {
  const [selectedVersion, setSelectedVersion] =
    React.useState(defaultVersion);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg border border-[#2B3E60] bg-[#172747] px-3 py-2.5 text-left transition hover:bg-[#203457]"
              />
            }
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-[#1E4FA3] text-white">
              <Building2 className="size-4" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-xs font-semibold text-white">
                {selectedVersion}
              </span>

              <span className="text-[10px] text-[#9BAAC5]">
                Current workspace
              </span>
            </div>

            <ChevronsUpDown className="size-4 shrink-0 text-[#9BAAC5]" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            className="w-56"
          >
            {versions.map((version) => (
              <DropdownMenuItem
                key={version}
                onSelect={() => setSelectedVersion(version)}
              >
                {version}

                {version === selectedVersion && (
                  <Check className="ml-auto size-4" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
