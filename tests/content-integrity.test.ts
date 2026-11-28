import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { registeredDemoIds } from "@/components/demos/registry";
import { lessonLoaders } from "@/content/lesson-loaders";
import { rawContent } from "@/content/registry";
import { parseContent } from "@/lib/content/parse";
import * as repo from "@/lib/content/repository";
import { validateContentGraph } from "@/lib/content/validate";

const ROOT = process.cwd();
const { graph, issues } = parseContent(rawContent);

/**
 * Chapter folder convention: `NN-slug` for the first book (ids `chNN`),
 * `<id>-slug` for other books (e.g. `sq01-ml-fundamentals`).
 */
function chapterDir(c: { id: string; slug: string; number: number }) {
  const name = c.id.startsWith("ch") ? `${String(c.number).padStart(2, "0")}-${c.slug}` : `${c.id}-${c.slug}`;
  return path.join(ROOT, "src/content/chapters", name);
}

function mdxSourceFor(c: { id: string; slug: string; number: number }, lessonSlug: string) {
  return readFileSync(path.join(chapterDir(c), "lessons", `${lessonSlug}.mdx`), "utf8");
}

describe("content graph", () => {
  it("passes Zod schemas", () => {
    expect(issues).toEqual([]);
  });

  it("has no dangling references or duplicates", () => {
    expect(validateContentGraph(graph)).toEqual([]);
  });

  it("covers every chapter of each book, numbered 1..N within the book", () => {
    const expected: Record<string, number> = { homl: 19, statquest: 12 };
    expect(graph.course.books.map((b) => b.id)).toEqual(Object.keys(expected));
    const partBook = new Map(graph.course.parts.map((p) => [p.id, p.bookId]));
    for (const [bookId, n] of Object.entries(expected)) {
      const numbers = graph.chapters.filter((c) => partBook.get(c.partId) === bookId).map((c) => c.number);
      expect(numbers, bookId).toEqual(Array.from({ length: n }, (_, i) => i + 1));
    }
    expect(new Set(graph.chapters.map((c) => c.partId))).toEqual(new Set(["part-1", "part-2", "sq-part-1", "sq-part-2"]));
  });

  it("chapters are ordered book by book", () => {
    const ids = graph.chapters.map((c) => c.id);
    expect(ids.indexOf("ch19")).toBeLessThan(ids.indexOf("sq01"));
  });

  it("lesson pager never crosses book boundaries", () => {
    for (const book of repo.getBooks()) {
      const seq = repo.getLessonSequence(book.id);
      if (seq.length === 0) continue;
      expect(repo.getAdjacentLessons(seq[0]!.lesson.id).previous, book.id).toBeUndefined();
      expect(repo.getAdjacentLessons(seq.at(-1)!.lesson.id).next, book.id).toBeUndefined();
    }
  });

  it("chapter labels disambiguate books", () => {
    expect(repo.chapterLabel(repo.getChapterById("ch03")!)).toBe("Fəsil 3");
    expect(repo.chapterLabel(repo.getChapterById("sq03")!)).toBe("StatQuest · Fəsil 3");
  });

  it("authored chapters are published with lessons; the rest are planned placeholders", () => {
    const authored = new Set(rawContent.chapterModules.filter((m) => (m.chapter.lessons ?? []).length > 0).map((m) => m.chapter.id));
    expect(authored.has("ch01") && authored.has("ch02")).toBe(true);
    for (const c of graph.chapters) {
      if (authored.has(c.id)) expect(c.status, c.id).not.toBe("planned");
      else expect(c.status === "planned" && c.lessons.length === 0, c.id).toBe(true);
    }
  });

  it("repository loads without throwing and exposes a lesson sequence", () => {
    const seq = repo.getLessonSequence();
    expect(seq.length).toBeGreaterThan(0);
    expect(repo.getAdjacentLessons(seq[0]!.lesson.id).previous).toBeUndefined();
    expect(repo.getAdjacentLessons(seq[1]!.lesson.id).previous?.lesson.id).toBe(seq[0]!.lesson.id);
  });
});

describe("lessons ↔ MDX", () => {
  const lessons = graph.chapters.flatMap((c) => c.lessons.map((l) => ({ c, l })));

  it.each(lessons.map(({ c, l }) => [l.id, c, l] as const))("%s has an MDX loader", (_id, _c, l) => {
    expect(lessonLoaders[l.id]).toBeTypeOf("function");
  });

  it.each(lessons.map(({ c, l }) => [l.id, c, l] as const))(
    "%s: MDX <Section> ids match metadata (same order)",
    (_id, c, l) => {
      const src = mdxSourceFor(c, l.slug);
      const ids = [...src.matchAll(/<Section id="([^"]+)">/g)].map((m) => m[1]);
      expect(ids).toEqual(l.sections.map((s) => s.id));
    },
  );

  it.each(lessons.map(({ c, l }) => [l.id, c, l] as const))("%s: MDX embeds reference registered ids", (_id, c, l) => {
    const src = mdxSourceFor(c, l.slug);
    for (const [, id] of src.matchAll(/<Demo id="([^"]+)"/g)) expect(repo.getDemo(id!), `demo ${id}`).toBeDefined();
    for (const [, id] of src.matchAll(/<PythonExample id="([^"]+)"/g)) expect(repo.getCodeExample(id!), `code ${id}`).toBeDefined();
    for (const [, id] of src.matchAll(/<Media id="([^"]+)"/g)) expect(repo.getMedia(id!), `media ${id}`).toBeDefined();
    for (const [, id] of src.matchAll(/<Term id="([^"]+)"/g)) expect(repo.getTerm(id!), `term ${id}`).toBeDefined();
    for (const [, id] of src.matchAll(/<Dataset id="([^"]+)"/g)) expect(repo.getDataset(id!), `dataset ${id}`).toBeDefined();
  });

  it("every lesson demo/code reference is actually embedded in its MDX", () => {
    for (const { c, l } of lessons) {
      const src = mdxSourceFor(c, l.slug);
      for (const d of l.interactiveDemoReferences) expect(src, `${l.id} → ${d}`).toContain(`<Demo id="${d}"`);
      for (const code of l.codeExampleIds) expect(src, `${l.id} → ${code}`).toContain(`<PythonExample id="${code}"`);
    }
  });
});

describe("assets", () => {
  it("dataset files match their declared columns and row count", () => {
    for (const d of graph.datasets) {
      const text = readFileSync(path.join(ROOT, "public", d.file), "utf8");
      const lines = text.trim().split(/\r?\n/);
      expect(lines[0]!.split(","), d.id).toEqual(d.columns.map((c) => c.name));
      expect(lines.length - 1, d.id).toBe(d.rows);
    }
  });

  it("every content demo has a client component and vice versa", () => {
    expect(new Set(graph.demos.map((d) => d.id))).toEqual(new Set(registeredDemoIds));
  });

  it("code example files exist", () => {
    for (const c of graph.codeExamples) expect(existsSync(path.join(ROOT, "src/content", c.file)), c.file).toBe(true);
  });

  it("local media files exist in public/", () => {
    for (const m of graph.media) {
      if ((m.type === "image" || m.type === "video") && m.src.startsWith("/")) {
        expect(existsSync(path.join(ROOT, "public", m.src)), m.src).toBe(true);
      }
    }
  });
});
