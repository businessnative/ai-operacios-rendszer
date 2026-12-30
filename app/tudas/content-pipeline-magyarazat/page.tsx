import type { Metadata } from "next";
import {
  ArticleCallout,
  ArticleH2,
  ArticleShell,
} from "../../../components/pages/article";

export const metadata: Metadata = {
  title: "Content pipeline — ötlettől a publikálásig",
  description:
    "Hogyan működik a content pipeline modul: felvételtől a kész, több csatornára optimalizált tartalomig.",
  alternates: { canonical: "/tudas/content-pipeline-magyarazat" },
};

const slug = "content-pipeline-magyarazat";

export default function ContentPipelinePage() {
  return (
    <ArticleShell slug={slug}>
      <p>
        A tartalom-előállítás a legtöbb szolgáltató vállalkozó számára kettős frusztrációt jelent: tudják, hogy kellene, de az időráfordítás és az eredmény aránya sokszor nem stimmel. Felvesznek egy videót — aztán ott van a szerkesztés, a felirat, az optimalizálás YouTube-ra, a rövid verzió Instagramra, a hosszabb változat LinkedInre, a szöveges összefoglaló hírlevélbe.
      </p>
      <ArticleCallout>
        Az Orma Studio content pipeline modulja erre a szűk keresztmetszetre épül: az emberi input a felvétel, az összes többi lépés a rendszer feladata.
      </ArticleCallout>

      <ArticleH2>
        A pipeline lépései
      </ArticleH2>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        1. Felvétel
      </h3>
      <p>
        A vállalkozó rögzít egy nyers videót — telefonnal, webkamerával, vagy profi kamerával. A minőség számít, de nem kritikus: a rendszer számos technikai hibát ki tud korrigálni. A tartalom minősége viszont az emberi félé marad.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        2. Transzkripció
      </h3>
      <p>
        Az OpenAI Whisper modell a videót szöveggé alakítja — magyar és angol nyelven egyaránt, időbélyegekkel. A transzkripció pontossága 95% felett van jó minőségű hangfelvétel esetén.
      </p>
      <p>
        A transzkripció az összes többi lépés alapja: ebből dolgozik a vágási ügynök, a felirat-generátor és a szöveges tartalom-gyártó.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        3. Vágás és szerkesztés
      </h3>
      <p>
        Az AI-alapú vágási ügynök azonosítja a töltelékszavakat, a hosszú szüneteket és az ismétléseket, majd ezek eltávolításával létrehozza a vágott verziót. Az eredmény egy FFmpeg-alapú szerkesztési script, amelyet a rendszer végrehajt.
      </p>
      <p>
        A vágási javaslatok böngészőben tekinthetők meg és módosíthatók — a vállalkozó dönt, mielőtt véglegesítés történik.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        4. Felirat
      </h3>
      <p>
        A transzkripció alapján a rendszer feliratokat generál: rövid mondategységek, dinamikus megjelenés, nagy betűs kulcsszavak kiemelve. A felirat SRT formátumban is exportálható.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        5. Rövid formátumok
      </h3>
      <p>
        A hosszú videóból automatikusan kiválasztja a rendszer a legjobb 60-90 másodperces részleteket — ezek lesznek az Instagram Reels, YouTube Shorts és TikTok anyagok. A kiválasztás a legmagasabb információsűrűségű, legdinamikusabb részek alapján történik.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        6. Szöveges tartalom
      </h3>
      <p>
        A transzkripció alapján Claude Sonnet generál:
      </p>
      <ul className="list-none space-y-2">
        {[
          "LinkedIn-poszt (800-1200 karakter, hook + érték + CTA szerkezettel)",
          "Instagram caption (rövidebb, hashtag-ekkel)",
          "Hírlevél-összefoglaló (300-500 szó, a videó főüzenetét kiemelve)",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p>
        A szöveges tartalmak jóváhagyásra kerülnek a vállalkozóhoz, mielőtt publikálódnának.
      </p>

      <h3 className="font-display font-normal text-fg text-[1.2rem] tracking-[-0.008em] leading-snug mt-8 mb-3">
        7. Publikálás
      </h3>
      <p>
        A jóváhagyott anyagok a megadott csatornákra kerülnek — YouTube, Instagram, LinkedIn — az optimális időpontokban. A publikálás ütemezése configolható.
      </p>

      <ArticleH2>
        Mi marad az embernél?
      </ArticleH2>
      <p>
        A tartalom legfontosabb eleme — a tudás, a nézőpont, a tapasztalat — kizárólag az embertől jöhet. A pipeline ezt nem helyettesíti, hanem sokszorozza: ugyanannyi felvételből több felhasználható tartalom készül, kevesebb idő alatt.
      </p>
      <p>
        A jóváhagyási pontok szándékosan vannak beleépítve: a vágott verzió átnézése, a szöveges tartalmak ellenőrzése. Nem azért, mert az AI hibázna (bár ez sem zárható ki), hanem mert a vállalkozó hangnemének és értékeinek megőrzése az emberi felülvizsgálatot igényli.
      </p>

      <ArticleH2>
        Milyen csatornákon működik?
      </ArticleH2>
      <ul className="list-none space-y-2">
        {[
          "YouTube (hosszú + Shorts)",
          "Instagram (feed + Reels)",
          "LinkedIn (videó + szöveges poszt)",
          "E-mail hírlevél (Kit / ConvertKit integráción keresztül)",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p>
        A csatornák köre bővíthető — a pipeline architektúra moduláris, és új output típusok hozzáadhatók.
      </p>
    </ArticleShell>
  );
}
