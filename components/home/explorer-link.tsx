"use client";

import type { ReactNode } from "react";

import { focusExplorer, type ExplorerSection } from "@/components/home/explorer-store";
import type { TagId } from "@/lib/menu";

export function ExplorerLink({
  tags,
  query,
  section,
  className,
  children,
}: {
  tags?: TagId[];
  query?: string;
  section?: ExplorerSection;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#carta"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        focusExplorer({ tags, query, section });
      }}
    >
      {children}
    </a>
  );
}
