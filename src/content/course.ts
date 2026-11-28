import type { z } from "zod";
import type { courseSchema } from "@/lib/schemas";

/**
 * The platform hosts several book-based tracks. Every part belongs to a book
 * and every chapter to a part, so a book's table of contents is derived from
 * `parts` + chapter modules — nothing else needs to know which book is which.
 */
export const course: z.input<typeof courseSchema> = {
  id: "ml-akademiya",
  slug: "ml-akademiya",
  title: "ML Akademiya",
  subtitle: "Maşın öyrənməsini interaktiv öyrənin",
  description:
    "Kitablara əsaslanan interaktiv kurslar: vizual simulyasiyalar, riyazi intuisiya, Python laboratoriyaları və praktiki tapşırıqlar. Hər kitabın öz yolu var — istədiyinizdən başlayın.",
  locale: "az",
  books: [
    {
      id: "homl",
      slug: "praktik-mashin-oyrenmesi",
      shortTitle: "HOML",
      title: "Praktik Maşın Öyrənməsi",
      subtitle: "Scikit-Learn və PyTorch ilə interaktiv kurs",
      description:
        "Maşın öyrənməsinin əsaslarından dərin öyrənməyə qədər: vizual simulyasiyalar, riyazi intuisiya, Python laboratoriyaları və praktiki tapşırıqlarla mərhələli kurs.",
      highlights: [
        "Klassik ML-dən transformerlərə və gücləndirməli öyrənməyə qədər 19 fəsil",
        "Scikit-Learn və PyTorch ilə işlənib yoxlanılmış Python nümunələri",
        "Hər fəsildə interaktiv demolar, testlər və praktiki tapşırıqlar",
      ],
      source: {
        title: "Hands-On Machine Learning with Scikit-Learn and PyTorch",
        author: "Aurélien Géron",
        publisher: "O'Reilly Media",
        year: 2025,
        url: "https://homl.info",
      },
    },
    {
      id: "statquest",
      slug: "vizual-ml-beledcisi",
      shortTitle: "StatQuest",
      title: "Vizual ML Bələdçisi",
      subtitle: "Hər addımı şəkillə: maşın öyrənməsinin intuitiv izahı",
      description:
        "Maşın öyrənməsinin əsas fikirlərini kiçik, əl ilə hesablana bilən nümunələrlə, addım-addım və bol vizuallaşdırma ilə izah edən kurs. Düsturlar sona saxlanılır: əvvəlcə şəkil, sonra intuisiya, sonra riyaziyyat.",
      highlights: [
        "Hər anlayış bir neçə nöqtədən ibarət kiçik məlumatla, əl ilə izlənilə bilən hesablamalarla",
        "Hər dərsdə nöqtələri sürükləyib nəticəni dərhal görə biləcəyiniz interaktiv qrafiklər",
        "Riyaziyyat qorxusuz: hər düstur əvvəlcə sözlə və şəkillə, sonra simvollarla",
      ],
      source: {
        title: "The StatQuest Illustrated Guide to Machine Learning",
        author: "Josh Starmer",
        year: 2022,
        url: "https://statquest.org",
      },
    },
  ],
  parts: [
    {
      id: "part-1",
      bookId: "homl",
      number: 1,
      title: "Maşın öyrənməsinin əsasları",
      description:
        "Klassik ML: məlumatla işləmə, reqressiya və təsnifat, model təlimi, qərar ağacları, ansambllar, ölçü azaldılması və nəzarətsiz öyrənmə.",
    },
    {
      id: "part-2",
      bookId: "homl",
      number: 2,
      title: "Neyron şəbəkələr və dərin öyrənmə",
      description:
        "Süni neyron şəbəkələri, PyTorch, kompüter görməsi, ardıcıllıqlar, transformerlər, generativ modellər və gücləndirməli öyrənmə.",
    },
    {
      id: "sq-part-1",
      bookId: "statquest",
      number: 1,
      title: "Təməl: məlumat, modellər və optimallaşdırma",
      description:
        "Maşın öyrənməsi nə edir, modelləri necə yoxlayırıq, statistikanın əsas anlayışları, xətti reqressiya və qradiyent enmə.",
    },
    {
      id: "sq-part-2",
      bookId: "statquest",
      number: 2,
      title: "Təsnifat və populyar alqoritmlər",
      description:
        "Logistik reqressiya, naiv Bayes, modellərin qiymətləndirilməsi, requlyarizasiya, qərar ağacları, dayaq vektorları və neyron şəbəkələr.",
    },
  ],
};
