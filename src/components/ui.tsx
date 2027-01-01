import type { ReactNode } from "react";

export const buttonPrimary =
  "type-label inline-flex items-center justify-center gap-2 rounded-frame border border-transparent bg-primary px-6 py-2 text-on-primary hover:bg-primary-hover";

export const buttonSecondary =
  "type-label inline-flex items-center justify-center gap-2 rounded-frame border border-line bg-surface-low px-4 py-2 text-ink hover:bg-surface-mid";

export const textLink =
  "type-label inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="type-meta mb-1 text-ink-muted">{children}</p>;
}

/** Latin technology names: always left to right in mono, on Arabic pages too. */
export function Stack({ children }: { children: ReactNode }) {
  return (
    <span lang="en" dir="ltr" className="type-meta inline-block text-ink-muted">
      {children}
    </span>
  );
}
