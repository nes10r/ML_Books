import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { bookHref, getChapters, getCourseStats, getVisibleLessons, isAvailable } from "@/lib/content/repository";
import { t } from "@/lib/i18n/az";
import type { Book } from "@/lib/schemas";
import { formatDuration } from "@/lib/utils";
import { ChapterProgress } from "./chapter-progress";

/** Landing-page card for one book track: source, stats, progress and a link to its table of contents. */
export function BookCard({ book }: { book: Book }) {
  const stats = getCourseStats(book.id);
  const lessonIds = getChapters(book.id)
    .filter((c) => isAvailable(c.status))
    .flatMap((c) => getVisibleLessons(c).filter((l) => isAvailable(l.status)).map((l) => l.id));

  return (
    <Link
      href={bookHref(book)}
      className="group flex h-full flex-col gap-5 rounded-2xl border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-7"
    >
      <div className="flex items-start gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary-soft-foreground">
          <BookOpen className="size-6" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{book.shortTitle}</p>
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-balance group-hover:text-primary">{book.title}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{book.subtitle}</p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-pretty">{book.description}</p>

      <p className="text-xs text-muted-foreground">
        {t.books.basedOn}: <i>{book.source.title}</i> — {book.source.author}
      </p>

      <dl className="grid grid-cols-3 gap-2 text-center">
        {[
          { label: t.books.readyChapters, value: `${stats.availableChapterCount}/${stats.chapterCount}` },
          { label: t.lesson.lessons, value: stats.lessonCount },
          { label: "demo", value: stats.demoCount },
        ].map((s) => (
          <div key={s.label} className="flex flex-col-reverse rounded-lg border bg-surface-muted/40 px-2 py-2.5">
            <dt className="text-[11px] text-muted-foreground">{s.label}</dt>
            <dd className="font-serif text-xl font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto space-y-3">
        {lessonIds.length > 0 && <ChapterProgress lessonIds={lessonIds} />}
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          {t.books.open} · {formatDuration(stats.totalMinutes)}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
