import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { content, paths, type Locale, type PageKey } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";

/** Header, main and footer around every page. */
export function PageFrame({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PageKey;
  children: ReactNode;
}) {
  const t = content[locale];
  const other: Locale = locale === "en" ? "ar" : "en";

  return (
    <>
      <a
        href="#main"
        className="type-label sr-only rounded-frame bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-10"
      >
        {t.skipToContent}
      </a>

      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          {page === "home" ? (
            <Link href={paths.home[locale]} className="flex items-center gap-2">
              <span className="type-title">{t.name}</span>
              <span className="type-meta hidden text-ink-muted sm:inline">
                · {t.city}
              </span>
            </Link>
          ) : (
            <Link
              href={`${paths.home[locale]}#work`}
              className="type-label inline-flex items-center gap-2 text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
              {t.caseStudy.back}
            </Link>
          )}

          <div className="flex items-center gap-2 sm:gap-6">
            {page === "home" && (
              <nav aria-label={t.nav.label} className="hidden gap-6 sm:flex">
                {(["work", "experience", "about"] as const).map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="type-label text-ink-muted hover:text-ink"
                  >
                    {t.nav[id]}
                  </a>
                ))}
              </nav>
            )}
            <div className="flex items-center gap-2">
              <ThemeToggle label={t.toggleTheme} />
              <Link
                href={paths[page][other]}
                lang={other}
                hrefLang={other}
                className="type-label shrink-0 rounded-full border border-line bg-surface-low px-4 py-1.5 font-sans hover:bg-surface-mid"
              >
                {t.switchLanguage}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-line">
        <div className="type-meta mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-6 text-ink-muted sm:px-6">
          <p>{t.footer.start}</p>
          <p>{t.footer.end}</p>
        </div>
      </footer>
    </>
  );
}
