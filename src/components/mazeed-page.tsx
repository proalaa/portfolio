import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { content, links, paths, type Locale } from "@/content/site";
import { PageFrame } from "@/components/chrome";
import {
  buttonPrimary,
  buttonSecondary,
  Eyebrow,
  textLink,
} from "@/components/ui";

const column = "mx-auto max-w-3xl px-4 sm:px-6";

function Figure({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="rounded-card border border-line bg-surface-low p-3 sm:p-4">
        {children}
        <figcaption className="type-meta mt-3 px-1 text-ink-muted">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}

export function MazeedPage({ locale }: { locale: Locale }) {
  const t = content[locale].caseStudy;
  const media = "block h-auto w-full rounded-frame border border-line";

  return (
    <PageFrame locale={locale} page="mazeed">
      <article>
        <header className={`${column} pt-10 pb-12 sm:pt-20`}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="type-display mb-6 text-balance">{t.title}</h1>
          <p className="type-lead mb-8 text-pretty text-ink-muted">{t.lead}</p>
          <dl className="grid grid-cols-2 gap-6 border-y border-line py-6 sm:grid-cols-4">
            {t.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="type-meta mb-1 text-ink-muted">{fact.label}</dt>
                <dd className="type-body">
                  <bdi>{fact.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <Figure caption={t.videoCaption}>
          <video
            controls
            muted
            playsInline
            preload="none"
            poster="/work/mazeed-poster.webp"
            width={1280}
            height={610}
            aria-label={t.videoLabel}
            className={media}
          >
            <source src="/work/mazeed.mp4" type="video/mp4" />
          </video>
        </Figure>

        <section className={`${column} py-12`}>
          <h2 className="type-headline mb-4">{t.problem.title}</h2>
          <div className="type-lead flex flex-col gap-4 text-pretty text-ink-muted">
            {t.problem.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={column}>
          <div className="border-t border-line py-12">
            <h2 className="type-headline mb-6">{t.decisions.title}</h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {t.decisions.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-card border border-line bg-surface-low p-5 sm:p-6"
                >
                  <h3 className="type-title mb-1">{item.title}</h3>
                  <p className="type-body text-pretty text-ink-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Figure caption={t.cartCaption}>
          <Image
            src="/work/mazeed-cart.webp"
            alt={t.cartAlt}
            width={1280}
            height={720}
            className={media}
          />
        </Figure>

        <section className={`${column} py-12 sm:pb-20`}>
          <h2 className="type-headline mb-4">{t.outcome.title}</h2>
          <p className="type-lead mb-6 text-pretty text-ink-muted">
            {t.outcome.body}
          </p>
          <a href={links.mazeed} className={textLink}>
            {t.visit}
            <ArrowUpRight
              className="size-4 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>
          <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line pt-8">
            <Link
              href={`${paths.home[locale]}#work`}
              className={buttonSecondary}
            >
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
              {t.allWork}
            </Link>
            <a href={`mailto:${links.email}`} className={buttonPrimary}>
              {t.discuss}
            </a>
          </div>
        </section>
      </article>
    </PageFrame>
  );
}
