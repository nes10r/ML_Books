import type { Metadata } from "next";
import Link from "next/link";
import { ChapterCard } from "@/components/course/chapter-card";
import { PageContainer, PageHeader } from "@/components/layout/page-header";
import { bookHref, getBooks, getChaptersByPart, getParts } from "@/lib/content/repository";
import { t } from "@/lib/i18n/az";

export const metadata: Metadata = { title: t.curriculum.title };

export default function CurriculumPage() {
  return (
    <PageContainer>
      <PageHeader title={t.curriculum.title} description={t.curriculum.intro}>
        <nav aria-label={t.books.title} className="flex flex-wrap gap-2 pt-1">
          {getBooks().map((b) => (
            <a key={b.id} href={`#${b.id}`} className="rounded-full border bg-surface px-3 py-1 text-sm hover:border-primary/40">
              {b.title}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="space-y-20">
        {getBooks().map((book) => (
          <section key={book.id} id={book.id} className="scroll-mt-20 space-y-12" aria-labelledby={`${book.id}-title`}>
            <div className="border-b pb-4">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{book.shortTitle}</p>
              <h2 id={`${book.id}-title`} className="font-serif text-3xl font-semibold tracking-tight">
                <Link href={bookHref(book)} className="hover:text-primary">
                  {book.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t.books.basedOn}: <i>{book.source.title}</i> — {book.source.author}
              </p>
            </div>
            {getParts(book.id).map((part) => (
              <div key={part.id} aria-labelledby={`${part.id}-h`} role="group">
                <div className="mb-5 max-w-3xl">
                  <p className="text-sm font-medium text-primary">
                    {t.curriculum.part} {part.number}
                  </p>
                  <h3 id={`${part.id}-h`} className="font-serif text-2xl font-semibold tracking-tight">
                    {part.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{part.description}</p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {getChaptersByPart(part.id).map((c) => (
                    <li key={c.id}>
                      <ChapterCard chapter={c} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </PageContainer>
  );
}
