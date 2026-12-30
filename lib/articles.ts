export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "AI ALAPOK" | "ÜGYNÖKÖK" | "AUTOMATIZÁCIÓ";
  date: string; // ISO date
  readingTime: string;
  featured?: boolean;
}

export const articles: Article[] = [
  {
    slug: "mi-az-ai-ugynok",
    title: "Mi az AI ügynök?",
    excerpt:
      "Miben különbözik egy chatbottól, hogyan működik, és miért fontos a vállalkozásod számára.",
    category: "AI ALAPOK",
    date: "2026-04-15",
    readingTime: "8 perc",
    featured: true,
  },
  {
    slug: "claude-gpt-gemini-osszehasonlitas",
    title: "Claude, GPT, Gemini — melyiket mire?",
    excerpt:
      "A három meghatározó AI-modell összehasonlítása: miben erős mindegyik, és melyik illik a te igényeidre.",
    category: "AI ALAPOK",
    date: "2026-04-12",
    readingTime: "7 perc",
  },
  {
    slug: "hogyan-mukodik-az-ai-automatizacio",
    title: "Hogyan működik az AI automatizáció?",
    excerpt:
      "Lépésről lépésre: hogyan épül fel egy AI-alapú automatizációs rendszer egy szolgáltató vállalkozásban.",
    category: "AUTOMATIZÁCIÓ",
    date: "2026-04-10",
    readingTime: "9 perc",
  },
  {
    slug: "porta-ugynok-bevezetes",
    title: "Porta ügynök — az első vonalad",
    excerpt:
      "Mit csinál pontosan a Porta agent, hogyan minősíti az érdeklődőket, és mi történik utána.",
    category: "ÜGYNÖKÖK",
    date: "2026-04-08",
    readingTime: "6 perc",
  },
  {
    slug: "5-jel-hogy-kell-ai-rendszer",
    title: "5 jel, hogy ideje AI-rendszert építened",
    excerpt:
      "Ha felismered magad ebben az öt helyzetben, valószínűleg már most is túl sok időt töltesz rutinfeladatokkal.",
    category: "AUTOMATIZÁCIÓ",
    date: "2026-04-05",
    readingTime: "5 perc",
  },
  {
    slug: "content-pipeline-magyarazat",
    title: "Content pipeline — ötlettől a publikálásig",
    excerpt:
      "Hogyan működik a content pipeline modul: felvételtől a kész, több csatornára optimalizált tartalomig.",
    category: "ÜGYNÖKÖK",
    date: "2026-04-02",
    readingTime: "7 perc",
  },
];
