import type { Metadata } from "next";
import {
  ArticleCallout,
  ArticleH2,
  ArticleShell,
} from "../../../components/pages/article";

export const metadata: Metadata = {
  title: "Porta ügynök — az első vonalad",
  description:
    "Mit csinál pontosan a Porta agent, hogyan minősíti az érdeklődőket, és mi történik utána.",
  alternates: { canonical: "/tudas/porta-ugynok-bevezetes" },
};

const slug = "porta-ugynok-bevezetes";

export default function PortaUgynokPage() {
  return (
    <ArticleShell slug={slug}>
      <p>
        Az Orma Studio rendszerének egyik legközvetlenebb modulja a Porta ügynök — az első pont, ahol az érdeklődő és a vállalkozás AI-rendszere találkozik. Ebben a cikkben részletesen bemutatjuk, hogyan működik, mit csinál pontosan, és miért fontos az első érintkezési pont minősége.
      </p>

      <ArticleH2>
        Mi a Porta ügynök feladata?
      </ArticleH2>
      <p>
        A Porta ügynök a weboldalon megjelenő AI-alapú chat widget. Neve a portás szerepéből fakad: ő az, aki fogadja az érkezőket, megérti, mit keresnek, és a megfelelő irányba tereli őket — vagy jelzi a gazdának, ha valaki fontos vendég érkezett.
      </p>
      <p>
        A Porta három fő feladatot lát el:
      </p>
      <ul className="list-none space-y-3">
        {[
          {
            title: "Fogadás és első választ",
            desc: "Azonnal reagál minden weboldali megkeresésre, 24 óra, hét nap. A látogató soha nem találkozik üres chatablakkal vagy órákon át tartó várakozással.",
          },
          {
            title: "Lead-minősítés",
            desc: "A párbeszéd során azonosítja a látogató szándékát, érdeklődési területét és sürgősségét. Nem egy generikus kérdőív — hanem természetes conversational AI, amely az adott kontextusra reagál.",
          },
          {
            title: "Értesítés és dokumentálás",
            desc: "A minősítés eredményét azonnal elküldi a vállalkozónak Telegramon (5 percen belül), és rögzíti az adatbázisban a lead adatait és a párbeszéd összefoglalóját.",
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
        Hogyan minősíti a leadeket?
      </ArticleH2>
      <p>
        A Porta nem egyszerűen összegyűjti a nevet és az e-mail-címet. A párbeszéd alapján pontszámot rendel minden érdeklődőhöz — ezt hívjuk lead-scoring-nak.
      </p>
      <p>
        A pontszám több dimenzióból épül fel:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Mennyire konkrét az igény? (\"szeretnék valamit\" vs. \"havi 30 érdeklődőm van, ebből csak 5-öt tudok követni\")",
          "Van-e meglévő vállalkozás és aktív ügyfélkör?",
          "Mennyi a döntési hatáskör? (saját vállalkozó vagy megbízott?)",
          "Milyen gyorsan szeretne lépni?",
          "Illeszkedik-e a vállalkozó szakmája az Orma Studio célcsoportjához?",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p>
        A pontszám alapján három kategóriába kerül a lead: meleg (azonnal értesítés + személyes follow-up), langyos (automatizált e-mail sorozat), hideg (archiválás, esetleg nurture).
      </p>

      <ArticleH2>
        Mi történik a minősítés után?
      </ArticleH2>
      <p>
        A Porta a besorolás elvégzése után átadja a stafétát a következő folyamatnak:
      </p>
      <ul className="list-none space-y-2">
        {[
          "Meleg lead esetén a vállalkozó kap egy Telegram üzenetet az összefoglalóval és a lead elérhetőségével. Az ügynök már el is küldte az érdeklődőnek az első, személyre szabott e-mailt, amely konzultációs időpontot ajánl.",
          "Langyos lead esetén elindul egy 3 e-mailes, 48 órán belüli follow-up sorozat. Ha az érdeklődő nem reagál, a Porta archiválja, de 30 nap múlva újra érint.",
          "Hideg lead esetén a rendszer dokumentálja az esetet, és nem indít aktív folyamatot — de az adat megmarad, és visszakereshető.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-fg-faint mt-1 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <ArticleH2>
        Amit a Porta nem csinál
      </ArticleH2>
      <ArticleCallout>
        Fontos tisztázni: a Porta ügynök nem veszi át az értékesítési tárgyalást. Nem próbál meg &quot;lezárni&quot; egy ajánlatot, nem ígér konkrét árakat, és nem helyettesíti a vállalkozóval való személyes konzultációt.
      </ArticleCallout>
      <p>
        A Porta az ajtón belülre segíti az érdeklődőt — de a döntési folyamat érdemben a vállalkozó és az ügyfél között zajlik. Az ügynök azt csinálja, amihez legjobb: gyorsan reagál, adatot gyűjt, és szűr. Az emberi kapcsolat megmarad annak, ami.
      </p>

      <ArticleH2>
        Technikai hátterük
      </ArticleH2>
      <p>
        A Porta Claude Sonnet alapon fut, az Orma Studio egyedi rendszerpromptjával és a vállalkozó profiljára szabva. Az adatbázis-kapcsolatot Supabase biztosítja, a Telegram értesítéseket a Bot API-n keresztüli webhook. Az egész rendszer Vercel serverless funkciókon fut — nincs szerver, amelyet karban kellene tartani.
      </p>
    </ArticleShell>
  );
}
