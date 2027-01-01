import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { content, links, paths, type Locale } from "@/content/site";
import { PageFrame } from "@/components/chrome";
import {
  buttonPrimary,
  buttonSecondary,
  Eyebrow,
  Stack,
  textLink,
} from "@/components/ui";

const card = "overflow-hidden rounded-card border border-line bg-surface-low";
const column = "mx-auto max-w-3xl px-4 sm:px-6";

export function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const { dashboard, mazeed, more } = t.work;

  return (
    <PageFrame locale={locale} page="home">
      <section className={`${column} pt-10 pb-12 sm:pt-20`}>
        <p className="type-meta mb-6 flex items-baseline gap-2 text-ink-muted">
          <span
            className="size-2 shrink-0 rounded-full bg-positive"
            aria-hidden="true"
          />
          {t.hero.eyebrow}
        </p>
        <h1 className="type-display mb-6 text-balance">{t.hero.title}</h1>
        <p className="type-lead mb-8 max-w-prose text-pretty text-ink-muted">
          {t.hero.lead}
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#work" className={buttonPrimary}>
            {t.hero.primary}
          </a>
          <a href={`mailto:${links.email}`} className={buttonSecondary}>
            <Mail className="size-4" aria-hidden="true" />
            {t.hero.secondary}
          </a>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="border-t border-line py-12">
          <div className="mx-auto mb-8 max-w-3xl sm:px-6">
            <Eyebrow>{t.work.eyebrow}</Eyebrow>
            <h2 className="type-headline mb-2">{t.work.title}</h2>
            <p className="type-body max-w-prose text-pretty text-ink-muted">
              {t.work.intro}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:gap-8">
            <article className={`${card} grid lg:grid-cols-2`}>
              <div className="flex flex-col justify-between gap-6 p-5 sm:p-8">
                <div>
                  <p className="type-meta mb-4 text-ink-muted">
                    {dashboard.meta}
                  </p>
                  <h3 className="type-subhead mb-4">{dashboard.title}</h3>
                  <p className="type-body text-pretty text-ink-muted">
                    {dashboard.body}
                  </p>
                </div>
                <p className="border-t border-line pt-4">
                  <Stack>{dashboard.stack}</Stack>
                </p>
              </div>
              <div className="flex flex-col justify-center border-t border-line bg-surface-mid px-5 pt-5 pb-2 sm:px-8 sm:pt-8 lg:border-s lg:border-t-0">
                <p id="figures-label" className="type-meta text-ink-muted">
                  {dashboard.figuresLabel}
                </p>
                <dl
                  aria-labelledby="figures-label"
                  className="divide-y divide-line"
                >
                  {dashboard.figures.map((figure) => (
                    <div
                      key={figure.label}
                      className="flex flex-row-reverse items-baseline justify-between gap-4 py-4"
                    >
                      <dt className="type-body text-end text-ink-muted">
                        {figure.label}
                      </dt>
                      <dd
                        lang="en"
                        dir="ltr"
                        className="type-display tabular-nums"
                      >
                        {figure.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>

            <article className={`${card} grid lg:grid-cols-2`}>
              <div className="flex items-center border-b border-line bg-surface-mid p-4 sm:p-6 lg:border-e lg:border-b-0">
                <Image
                  src="/work/mazeed-listing.webp"
                  alt={mazeed.imageAlt}
                  width={1280}
                  height={720}
                  className="w-full rounded-frame border border-line"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-5 sm:p-8">
                <div>
                  <p className="type-meta mb-4 flex justify-between gap-2 text-ink-muted">
                    <span>{mazeed.meta}</span>
                    <span>{mazeed.output}</span>
                  </p>
                  <h3 className="type-subhead mb-4">{mazeed.title}</h3>
                  <p className="type-body text-pretty text-ink-muted">
                    {mazeed.body}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
                  <Link href={paths.mazeed[locale]} className={textLink}>
                    {mazeed.cta}
                    <ArrowRight
                      className="size-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <Stack>{mazeed.stack}</Stack>
                </div>
              </div>
            </article>

            <div className="grid gap-6 md:grid-cols-3">
              {more.map((project) => (
                <article
                  key={project.title}
                  className={`${card} flex flex-col justify-between gap-4 p-5 sm:p-6`}
                >
                  <div>
                    <p className="type-meta mb-2 flex justify-between gap-2 text-ink-muted">
                      <span>{project.meta}</span>
                      {project.result && (
                        <span className="text-positive">{project.result}</span>
                      )}
                    </p>
                    <h3 className="type-title mb-2">{project.title}</h3>
                    <p className="type-body text-pretty text-ink-muted">
                      {project.body}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                    <Stack>{project.stack}</Stack>
                    {project.link && (
                      <a
                        href={project.link.href}
                        lang="en"
                        dir="ltr"
                        className="type-meta inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                      >
                        {project.link.label}
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className={column}>
        <div className="border-t border-line py-12">
          <Eyebrow>{t.experience.eyebrow}</Eyebrow>
          <h2 className="type-headline mb-8">{t.experience.title}</h2>
          <ol className="flex flex-col gap-8">
            {t.experience.roles.map((role, index) => (
              <li
                key={role.period}
                className={`grid gap-2 sm:grid-cols-3 sm:gap-6 ${
                  index > 0 ? "border-t border-line pt-6" : ""
                }`}
              >
                <div className="text-ink-muted">
                  <p className="type-meta mb-0.5">{role.period}</p>
                  <p className="type-body">{role.place}</p>
                </div>
                <div className="sm:col-span-2">
                  <h3 className="type-title mb-1">{role.title}</h3>
                  <p className="type-body text-pretty text-ink-muted">
                    {role.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={column}>
        <div className="border-t border-line py-12">
          <Eyebrow>{t.personal.eyebrow}</Eyebrow>
          <h2 className="type-headline mb-6">{t.personal.title}</h2>
          <article className={`${card} p-5 sm:p-8`}>
            <div className="mb-4 flex items-center gap-3">
              <h3 className="type-subhead">{t.personal.name}</h3>
              <span className="type-meta rounded-full border border-line bg-surface-mid px-2.5 py-0.5 text-ink-muted">
                {t.personal.status}
              </span>
            </div>
            <p className="type-body mb-4 max-w-prose text-pretty text-ink-muted">
              {t.personal.body}
            </p>
            <p className="type-meta text-ink-muted">{t.personal.meta}</p>
          </article>
        </div>
      </section>

      <section id="about" className={column}>
        <div className="border-t border-line py-12 sm:py-20">
          <Eyebrow>{t.about.eyebrow}</Eyebrow>
          <h2 className="type-headline mb-4">{t.about.title}</h2>
          <div className="type-lead mb-8 flex max-w-prose flex-col gap-4 text-pretty text-ink-muted">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <a
                href={`mailto:${links.email}`}
                aria-label={`${t.about.emailLabel}: ${links.email}`}
                lang="en"
                dir="ltr"
                className={textLink}
              >
                {links.email}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </li>
            {(["linkedin", "github", "resume"] as const).map((key) => (
              <li key={key}>
                <a
                  href={links[key]}
                  className="type-label underline-offset-4 hover:text-primary hover:underline"
                >
                  {t.about[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageFrame>
  );
}
