import type { Metadata } from "next";
import {
  ArticleCallout,
  ArticleH2,
  ArticleShell,
} from "../../../components/pages/article";

export const metadata: Metadata = {
  title: "Hogyan működik az AI automatizáció?",
  description:
    "Lépésről lépésre: hogyan épül fel egy AI-alapú automatizációs rendszer egy szolgáltató vállalkozásban.",
  alternates: { canonical: "/tudas/hogyan-mukodik-az-ai-automatizacio" },
};

const slug = "hogyan-mukodik-az-ai-automatizacio";

export default function HogyankMukodikazAiAutomatizacioPage() {
  return (
    <ArticleShell slug={slug}>
      <p>
        Az AI automatizáció nem jelenti azt, hogy a vállalkozás &quot;magától megy&quot;. Sokkal pontosabb meghatározás: az ismétlődő, szabályszerű feladatok — amelyeket korábban az emberi idő és figyelem töltött ki — a rendszer felügyelete alá kerülnek, miközben az összetettebb döntések és a kapcsolatok az embernél maradnak.
      </p>
      <p>
        Ebben a cikkben lépésről lépésre bemutatjuk, hogyan épül fel egy ilyen rendszer egy szolgáltató vállalkozásban — a kiváltótól az eredményig.
      </p>

      <ArticleH2>
        1. lépés: A kiváltó esemény (trigger)
      </ArticleH2>
      <p>
        Minden automatizáció egy eseménnyel kezdődik. Ez lehet:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Valaki kitölt egy kapcsolatfelvételi űrlapot",
          "Valaki megnyit egy e-mailt",
          "Egy naptáreseménnyel kapcsolatos webhook érkezik (Cal.com foglalás)",
          "Időzítés alapú esemény — például minden hétfő reggel 8:00-kor",
          "Manuális indítás — a vállalkozó küld egy parancsot Telegramon",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p>
        A rendszer a triggerre reagálva elindít egy ügynököt vagy egy automatizált folyamatot.
      </p>

      <ArticleH2>
        2. lépés: Adatgyűjtés és kontextus-összeállítás
      </ArticleH2>
      <p>
        Mielőtt az ügynök cselekszik, összeállítja a szükséges kontextust. Ez általában a következőket jelenti:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Ki volt a kiváltó esemény alanya? (Például: ki töltötte ki az űrlapot, és mit adott meg.)",
          "Van-e korábbi interakció ezzel a személlyel az adatbázisban?",
          "Mi a folyamat jelenlegi státusza? (Új érdeklődő, meglévő ügyfél, lezárt ügy?)",
          "Milyen szabályok vonatkoznak erre a helyzetre?",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        3. lépés: Döntés és cselekvés
      </ArticleH2>
      <p>
        Az összegyűjtött kontextus alapján az AI-modell eldönti, mi a következő lépés. Például:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Ha az érdeklődő meleg lead (pontos igényleírás, vállalkozás neve megadva) → azonnali Telegram értesítés a vállalkozónak, személyre szabott e-mail az érdeklődőnek.",
          "Ha az érdeklődő nem ad elég információt → automatikus e-mail pontosító kérdéssel.",
          "Ha az ügyfél fizetett → onboarding folyamat elindítása, szerződés kiküldése.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        4. lépés: Human-in-the-loop pontok
      </ArticleH2>
      <p>
        Az AI automatizáció nem azt jelenti, hogy az ember kiesik a folyamatból. A jól tervezett rendszerben vannak olyan pontok, ahol az emberi döntés elkerülhetetlen — és ezeket a rendszer tudatosan beleépíti a folyamatba.
      </p>
      <p>
        Ilyen pontok például:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Egy ajánlat elküldése előtt a vállalkozó jóváhagyja az árat és a feltételeket.",
          "Egy érzékeny ügyfél-kommunikáció (panasz, reklamáció) esetén az ügynök megjelöli a feladatot emberi kezelésre.",
          "Havonta egyszer a vállalkozó átnézi a pipeline-t és dönt a stuck leadekről.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <ArticleCallout>
        A human-in-the-loop nem gyengeség — hanem az a tervezési döntés, amely megakadályozza, hogy a rendszer &quot;elszalad&quot; az emberi kontroll nélkül.
      </ArticleCallout>

      <ArticleH2>
        5. lépés: Naplózás és visszajelzés
      </ArticleH2>
      <p>
        Minden automatizált lépés naplózásra kerül. Ez azt jelenti, hogy visszanézheted, mi történt egy adott érdeklődővel, mikor küldte ki a rendszer az e-mailt, mi volt a válasz, és mi lett a végeredmény.
      </p>
      <p>
        A naplók alapján a rendszer folyamatosan finomítható: ha valamely e-mail-sorozat nem hoz visszajelzést, az tartalom-módosítást igényel; ha egy ügynök sorozatosan téves döntéseket hoz, az instrukciói frissítendők.
      </p>

      <ArticleH2>
        Az automatizáció nem ér véget az elindítással
      </ArticleH2>
      <p>
        A leggyakoribb félreértés az, hogy az automatizáció egyszeri projekt: felépítjük, és utána megy magától. A valóság az, hogy egy jól működő rendszer folyamatos figyelmet igényel — nem napi szintű beavatkozást, de rendszeres áttekintést és finomhangolást.
      </p>
      <p>
        Az Orma Studio retainer modell ebből a belátásból fakad: a rendszert nem csak felépítjük, hanem folyamatosan üzemeltetjük és fejlesztjük. A vállalkozó figyeli a vállalkozását, a rendszer figyeli a folyamatokat.
      </p>
    </ArticleShell>
  );
}
