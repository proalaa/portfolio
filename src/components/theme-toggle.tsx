"use client";

import { Contrast } from "lucide-react";
import { THEME_STORAGE_KEY } from "@/components/theme";

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const next = isDark ? "light" : "dark";

  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the theme still applies to this page.
  }
}

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted hover:bg-surface-mid hover:text-ink"
    >
      <Contrast className="size-4" aria-hidden="true" />
    </button>
  );
}
