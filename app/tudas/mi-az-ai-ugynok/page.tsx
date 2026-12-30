import type { Metadata } from "next";
import {
  ArticleCallout,
  ArticleH2,
  ArticleShell,
} from "../../../components/pages/article";

export const metadata: Metadata = {
  title: "Mi az AI ügynök?",
  description:
    "Miben különbözik egy chatbottól, hogyan működik, és miért fontos a vállalkozásod számára.",
  alternates: { canonical: "/tudas/mi-az-ai-ugynok" },
};

const slug = "mi-az-ai-ugynok";

export default function MiAzAiUgynokPage() {
  return (
    <ArticleShell slug={slug}>
      <p>
        Az &quot;AI ügynök&quot; kifejezés az utóbbi két évben a technológiai szótár egyik leggyakoribb szava lett — mégis sokan összekeverik a chatbotokkal, az automatizációs szkriptekkel vagy éppen az egyszerű AI-eszközökkel. Ebben a cikkben pontosan leírjuk, mi különbözteti meg az AI ügynököt a korábbi megközelítésektől, hogyan épül fel egy ilyen rendszer, és miért releváns ez a szolgáltató vállalkozások számára.
      </p>

      <ArticleH2>
        A chatbot és az AI ügynök közötti különbség
      </ArticleH2>
      <p>
        A hagyományos chatbot egy egyszerű kérdés-válasz rendszer: a felhasználó küld egy üzenetet, a rendszer válaszol, és ennyi. A folyamat stateless — minden egyes üzenetváltás önálló, és a chatbot nem cselekszik a párbeszéden kívül.
      </p>
      <p>
        Az AI ügynök ezzel szemben önálló cselekvésre képes egység. Kap egy célt vagy feladatot, majd önállóan dönt arról, milyen lépéseket kell tennie a cél eléréséhez. Eszközöket használ — például webes keresést, adatbázis-lekérdezést, e-mail küldést, naptár-kezelést —, és a korábbi lépések eredménye alapján módosítja a következő lépését.
      </p>
      <ArticleCallout>
        Az ügynök tehát nem csupán válaszol, hanem <strong className="font-normal text-accent-tone">cselekszik</strong>.
      </ArticleCallout>

      <ArticleH2>
        Az AI ügynök felépítése
      </ArticleH2>
      <p>
        Minden AI ügynök három alapelemet tartalmaz:
      </p>
      <ul className="list-none space-y-3">
        {[
          {
            title: "Modell (az agy)",
            desc: "A nagy nyelvi modell — például Claude Sonnet vagy GPT-4o — amely értelmezi a feladatot, dönt a következő lépésről, és megfogalmazza a kimenetet.",
          },
          {
            title: "Eszközök (a kezek)",
            desc: "Azok a funkciók, amelyeket az ügynök meghívhat: keresés, fájlírás, e-mail küldés, API-hívás, adatbázis-lekérdezés. Ezek teszik lehetővé, hogy a modell ne csak gondolkodjon, de cselekedjen is.",
          },
          {
            title: "Kontextus és memória",
            desc: "Az ügynök látja a feladat előzményeit, a korábbi lépések eredményeit, és felhasználja ezeket a döntéshozatalban. Egyes ügynökök hosszú távú memóriával is rendelkeznek — például adatbázisban tárolt ügyféladatokkal.",
          },
        ].map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>
              <strong className="text-fg font-medium">{item.title}:</strong>{" "}
              {item.desc}
            </span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        Az ügynök típusai
      </ArticleH2>
      <p>
        Nem minden ügynök egyforma. A legfontosabb különbség az autonómia szintjében rejlik:
      </p>
      <ul className="list-none space-y-3">
        {[
          {
            title: "Reaktív ügynök",
            desc: "Emberi utasításra aktiválódik, elvégzi a feladatot, és visszajelzést ad. Például egy lead-minősítő ügynök, amely akkor indul el, amikor valaki kitölt egy kapcsolatfelvételi űrlapot.",
          },
          {
            title: "Proaktív ügynök",
            desc: "Ütemezett vagy eseményvezérelt módon indul el emberi beavatkozás nélkül. Például egy heti riportot generáló ügynök, amely minden hétfőn reggel automatikusan összefoglalja az előző hét adatait.",
          },
          {
            title: "Multi-agent rendszer",
            desc: "Több ügynök dolgozik együtt, mindegyiknek megvan a saját szakterülete. Az Orma Studióban például van külön scout ügynök a lead-kutatáshoz, manager ügynök az értékesítési folyamathoz és finance ügynök a számlázáshoz — mindegyiket egy orchestrator koordinálja.",
          },
        ].map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>
              <strong className="text-fg font-medium">{item.title}:</strong>{" "}
              {item.desc}
            </span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        Hogyan jelenik meg ez egy szolgáltató vállalkozásban?
      </ArticleH2>
      <p>
        Az Orma Studio keretében az ügynökök olyan feladatokat vesznek át, amelyek korábban a vállalkozó idejét emésztették fel:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Egy érdeklődő ír a weboldalon — a Porta ügynök azonnal válaszol, minősíti az igényt, és értesíti a vállalkozót.",
          "Egy ügyfél fizet — az onboarding ügynök elküldi a szerződést, beállítja a hozzáféréseket, és létrehozza az ügyféldossziét.",
          "Egy videó elkészül — a content pipeline ügynök transzkribálja, vágja, feliratot készít, és publikálja.",
          "Hónap vége — a riport ügynök összefoglalja a bevételeket, a leadeket és a rendszer állapotát egy PDF-ben.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        Miben nem helyettesíti az ügynök az embert?
      </ArticleH2>
      <p>
        Az AI ügynök nem véletlenül tartalmaz emberi jóváhagyási pontokat. A legjobb rendszerek azok, amelyekben az emberi döntés és az AI végrehajtás jól el van választva. Az ügynök gyorsan, pontosan és fáradhatatlanul dolgozik — de a kontextust, a kapcsolatot és a végső ítéletet az ember hozza.
      </p>
      <p>
        Ez nem gyengeség, hanem tervezési elv. Az Orma Studio minden moduljában megvan a &quot;human-in-the-loop&quot; pont: az ügynök elvégzi az előkészítést, te döntöd el, mi kerül el.
      </p>

      <ArticleH2>
        Összefoglalás
      </ArticleH2>
      <p>
        Az AI ügynök nem varázs és nem is hype — egy konkrét technológiai architektúra, amely önállóan cselekvő, eszközöket használó, kontextust figyelő rendszereket jelent. A megfelelően tervezett ügynök-rendszer valóban kevesebb rutinmunkát jelent a vállalkozó számára, és kiszámíthatóbb, skálázhatóbb működést eredményez.
      </p>
      <p>
        A következő cikkekben megnézzük, hogy az egyes modellek (Claude, GPT, Gemini) hogyan viszonyulnak egymáshoz, és hogy mikor melyiket érdemes választani.
      </p>
    </ArticleShell>
  );
}
