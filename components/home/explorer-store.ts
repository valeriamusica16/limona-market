"use client";

import { useSyncExternalStore } from "react";

import type { SectionId, TagId } from "@/lib/menu";

export type ExplorerSection = SectionId | "todo";

export type ExplorerState = {
  section: ExplorerSection;
  tags: TagId[];
  query: string;
};

const INITIAL: ExplorerState = { section: "todo", tags: [], query: "" };
const listeners = new Set<() => void>();
let state = INITIAL;

function emit(next: ExplorerState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useExplorer() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}

export function setSection(section: ExplorerSection) {
  emit({ ...state, section });
}

export function toggleTag(tag: TagId) {
  emit({
    ...state,
    tags: state.tags.includes(tag) ? state.tags.filter((item) => item !== tag) : [...state.tags, tag],
  });
}

export function setQuery(query: string) {
  emit({ ...state, query });
}

export function resetExplorer() {
  emit(INITIAL);
}

export function focusExplorer(next: Partial<ExplorerState>) {
  emit({
    section: next.section ?? INITIAL.section,
    tags: next.tags ?? INITIAL.tags,
    query: next.query ?? INITIAL.query,
  });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("carta")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
