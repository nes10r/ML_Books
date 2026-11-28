import { BookMarked, CheckCircle2, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/course/breadcrumbs";
import { ChapterCard } from "@/components/course/chapter-card";
import { ContinueLearningButton } from "@/components/home/continue-learning";
import { PageContainer } from "@/components/layout/page-header";
import {
  getBookBySlug,
  getBooks,
  getChaptersByPart,
  getCourseStats,
  getLessonSequence,
  getParts,
  lessonHref,
} from "@/lib/content/repository";
import { t } from "@/lib/i18n/az";
import { formatDuration } from "@/lib/utils";

type Params = { bookSlug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getBooks().map((b) => ({ bookSlug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const book = getBookBySlug((await params).bookSlug);
  return book ? { title: book.title, description: book.description } : {};
}

export default async function BookPage({ params }: { params: Promise<Params> }) {
  const book = getBookBySlug((await params).bookSlug);
  if (!book) notFound();
  const stats = getCourseStats(book.id);
  const sequence = getLessonSequence(book.id).map((r) => ({
    id: r.lesson.id,
    title: r.lesson.title,
    href: lessonHref(r.chapter, r.lesson),
    chapterNumber: r.chapter.number,
  }));

  return (
    <PageContainer>
      <header className="grid gap-8 border-b pb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div className="space-y-4">
          <Breadcrumbs items={[{ label: t.nav.home, href: "/" }, { label: t.books.title, href: "/#books" }, { label: book.shortTitle }]} />
          <p className="text-sm font-semibold tracking-wider text-primary uppercase">{book.shortTitle}</p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{book.title}</h1>
          <p className="text-lg text-muted-foreground text-pretty">{book.subtitle}</p>
          <p className="max-w-2xl leading-relaxed text-pretty">{book.description}</p>
          <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <BookMarked className="size-4" aria-hidden />
            {t.books.basedOn}: <i>{book.source.title}</i> — {book.source.author} ({book.source.year})
            <a href={book.source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-primary hover:underline">
              <ExternalLink className="size-3.5" aria-hidden />
              <span className="sr-only">Kitabın saytı (yeni pəncərədə)</span>
            </a>
          </p>
          <div className="pt-2">
            <ContinueLearningButton sequence={sequence} />
          </div>
        </div>
        <div className="space-y-3">
          <dl className="grid grid-cols-2 gap-3">
            {[
              { label: t.books.readyChapters, value: `${stats.availableChapterCount}/${stats.chapterCount}` },
              { label: "Hazır dərs", value: stats.lessonCount },
              { label: "İnteraktiv demo", value: stats.demoCount },
              { label: "Təxmini həcm", value: formatDuration(stats.totalMinutes) },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border bg-surface p-4">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
          {book.highlights.length > 0 && (
            <section aria-labelledby="book-highlights" className="rounded-xl border bg-surface p-4">
              <h2 id="book-highlights" className="mb-2 text-sm font-semibold">
                {t.books.whatsInside}
              </h2>
              <ul className="space-y-1.5 text-sm">
                {book.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </header>

      <div className="mt-12 space-y-14">
        {getParts(book.id).map((part) => (
          <section key={part.id} aria-labelledby={`${part.id}-h`}>
            <div className="mb-5 max-w-3xl">
              <p className="text-sm font-medium text-primary">
                {t.curriculum.part} {part.number}
              </p>
              <h2 id={`${part.id}-h`} className="font-serif text-2xl font-semibold tracking-tight">
                {part.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{part.description}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {getChaptersByPart(part.id).map((c) => (
                <li key={c.id}>
                  <ChapterCard chapter={c} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-14 text-sm">
        <Link href="/#books" className="text-primary hover:underline">
          ← {t.books.allBooks}
        </Link>
      </p>
    </PageContainer>
  );
}
