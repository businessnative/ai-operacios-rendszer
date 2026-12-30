import type { Metadata } from "next";
import Link from "next/link";
import { fxWords } from "../../components/fx/words";
import { SectionBar, SectionRail } from "../../components/pages/section-index";

export const metadata: Metadata = {
  title: "Adatvédelmi tájékoztató",
  description:
    "Az Orma Studio adatvédelmi tájékoztatója — hogyan kezeljük az Ön személyes adatait.",
  alternates: { canonical: "/adatvedelmi" },
};

const sections = [
  { id: "bevezetes", label: "Bevezetés" },
  { id: "adatok", label: "Milyen adatokat gyűjtünk" },
  { id: "celok", label: "Miért gyűjtjük" },
  { id: "jogalap", label: "Jogalap" },
  { id: "harmadik-felek", label: "Harmadik felek" },
  { id: "cookie-k", label: "Cookie-k" },
  { id: "adatmegorzest", label: "Adatmegőrzés" },
  { id: "jogok", label: "Az Ön jogai" },
  { id: "biztonsag", label: "Adatbiztonság" },
  { id: "gyermekek", label: "Gyermekek adatai" },
  { id: "nemzetkozi", label: "Nemzetközi adattovábbítás" },
  { id: "modositasok", label: "Módosítások" },
  { id: "kapcsolat", label: "Kapcsolat" },
];

/** Section heading with a quiet "#" anchor that appears on hover or focus. */
function LegalH2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 className="font-display font-normal text-fg text-[1.3rem] tracking-[-0.008em] leading-snug mt-0 mb-4">
      <a
        href={`#${id}`}
        className="group focus-visible:outline-none focus-visible:underline underline-offset-4"
      >
        {children}
        <span aria-hidden="true" className="pg-anchor-mark ml-2 text-fg-faint">
          #
        </span>
      </a>
    </h2>
  );
}

export default function AdatvedelmiPage() {
  return (
    <div className="min-h-screen bg-page-bg">
      {/* Page hero */}
      <section className="border-b border-border pt-24 pb-16 px-6">
        <div className="max-w-[72rem] mx-auto">
          <span
            data-fx="fade"
            className="font-mono text-[11px] tracking-[0.2em] text-fg-dim uppercase block mb-4"
          >
            Jogi dokumentum
          </span>
          <h1 data-fx="words" className="type-h2 text-fg mb-4">
            {fxWords("Adatvédelmi tájékoztató")}
          </h1>
          <p data-fx="fade" data-fx-delay="200" className="text-fg-muted text-sm">
            Utolsó frissítés: 2026. április 15.
          </p>
        </div>
      </section>

      {/* Content area */}
      <div className="max-w-[75rem] mx-auto px-6 pt-16 md:pb-16">
        <div className="flex gap-16">
          {/* Sidebar index — follows the section in view. */}
          <aside className="hidden md:block w-56 shrink-0">
            <div className="sticky top-28">
              <SectionRail items={sections} label="Tartalom" />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 max-w-2xl">
            {/* 1. Bevezetés */}
            <section id="bevezetes" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="bevezetes">
                1. Bevezetés
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Az Orma Studio (továbbiakban: &quot;szolgáltató&quot;, &quot;mi&quot;) komolyan veszi az Ön személyes adatainak védelmét. Ez a tájékoztató ismerteti, hogy milyen adatokat gyűjtünk, azokat miért és hogyan kezeljük, valamint milyen jogokkal rendelkezik Ön az adatai felett.
              </p>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                <strong className="text-fg font-medium">Adatkezelő:</strong> Orma Studio (kitalált cég, ide a saját adataid kerülnek)
              </p>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                <strong className="text-fg font-medium">Kapcsolat:</strong>{" "}
                <a href="mailto:hello@orma.example" className="text-fg underline underline-offset-4 decoration-border-hover hover:decoration-accent-tone transition-colors">
                  hello@orma.example
                </a>
              </p>
              <p className="text-fg-muted leading-relaxed text-sm">
                Ez a tájékoztató az Európai Unió Általános Adatvédelmi Rendeletével (GDPR, 2016/679/EU rendelet) és az információs önrendelkezési jogról szóló 2011. évi CXII. törvénnyel összhangban készült.
              </p>
            </section>

            {/* 2. Adatok */}
            <section id="adatok" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="adatok">
                2. Milyen adatokat gyűjtünk
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Az Orma Studio az alábbi személyes adatokat gyűjtheti és kezelheti:
              </p>
              <h3 className="font-display font-normal text-fg text-[1.1rem] tracking-[-0.006em] leading-snug mt-6 mb-3">
                Közvetlenül Öntől kapott adatok
              </h3>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-2 mb-4">
                {[
                  "Név (keresztnév és/vagy teljes név)",
                  "E-mail cím",
                  "Cégnév, vállalkozás megnevezése",
                  "Telefonszám (ha Ön megadja)",
                  "A kapcsolatfelvétel során megosztott egyéb információk (pl. vállalkozás típusa, igények leírása)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <h3 className="font-display font-normal text-fg text-[1.1rem] tracking-[-0.006em] leading-snug mt-6 mb-3">
                Automatikusan gyűjtött adatok
              </h3>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-2">
                {[
                  "Böngészési adatok: IP-cím, böngésző típusa, operációs rendszer",
                  "Látogatási adatok: megtekintett oldalak, eltöltött idő, hivatkozó URL",
                  "Eszközadatok: képernyőfelbontás, eszköz típusa",
                  "Cookie-k és hasonló technológiák által gyűjtött adatok (ld. Cookie-k fejezet)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Célok */}
            <section id="celok" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="celok">
                3. Miért gyűjtjük az adatokat
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                A személyes adatokat kizárólag az alábbi, meghatározott célokra használjuk:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-3">
                {[
                  {
                    title: "Szolgáltatás nyújtása",
                    desc: "Az Orma Studio AI Operations keretében vállalt feladatok teljesítése, a megállapodás szerinti munkák elvégzése.",
                  },
                  {
                    title: "Kommunikáció",
                    desc: "Kapcsolattartás, ajánlatkészítés, kérdések megválaszolása, tájékoztatás a szolgáltatás alakulásáról.",
                  },
                  {
                    title: "Hírlevél és marketing",
                    desc: "Az Ön hozzájárulása alapján tájékoztatás az Orma Studio újdonságairól, esettanulmányokról, oktatóanyagokról.",
                  },
                  {
                    title: "Fejlesztés és javítás",
                    desc: "A weboldal, a szolgáltatás és az AI-rendszer folyamatos fejlesztése az anonim és aggregált látogatási adatok alapján.",
                  },
                  {
                    title: "Jogi megfelelés",
                    desc: "A vonatkozó jogszabályi kötelezettségek teljesítése, pl. számviteli és adózási előírások.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>
                      <strong className="text-fg font-medium">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Jogalap */}
            <section id="jogalap" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="jogalap">
                4. Adatfeldolgozás jogalapja
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Az adatkezelés minden esetben valamelyik GDPR-ban foglalt jogalapon történik:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-3">
                {[
                  {
                    title: "Hozzájárulás (GDPR 6. cikk (1) a))",
                    desc: "Hírlevél-feliratkozás, nem kötelező cookie-k esetén.",
                  },
                  {
                    title: "Szerződés teljesítése (GDPR 6. cikk (1) b))",
                    desc: "Ha Ön ügyfelünk, az adatkezelés a közöttünk fennálló szerződéses jogviszony teljesítéséhez szükséges.",
                  },
                  {
                    title: "Jogos érdek (GDPR 6. cikk (1) f))",
                    desc: "Analitika, biztonsági naplók, visszaélés-megelőzés — ahol az érdekmérlegelés alapján az adatkezelés arányos.",
                  },
                  {
                    title: "Jogi kötelezettség (GDPR 6. cikk (1) c))",
                    desc: "Számviteli törvény, adókötelezettségek teljesítése.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>
                      <strong className="text-fg font-medium">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 5. Harmadik felek */}
            <section id="harmadik-felek" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="harmadik-felek">
                5. Harmadik felek és adatfeldolgozók
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-6">
                A szolgáltatás nyújtásához az alábbi harmadik feleket vesszük igénybe. Ezek a szervezetek kizárólag az általunk meghatározott célra és feltételek szerint kezelik az adatokat.
              </p>
              <div className="space-y-4">
                {[
                  {
                    name: "Vercel, Inc.",
                    purpose: "Weboldal hosting és szerveroldali futtatás.",
                    location: "USA (EU–USA adatvédelmi keretrendszer alapján)",
                  },
                  {
                    name: "Supabase, Inc.",
                    purpose: "Adatbázis-szolgáltatás — ügyféladatok, érdeklődők, naplók tárolása.",
                    location: "USA / EU régió (AWS)",
                  },
                  {
                    name: "Stripe, Inc.",
                    purpose: "Online fizetés és számlázás.",
                    location: "USA (megfelelő biztosítékokkal)",
                  },
                  {
                    name: "Resend",
                    purpose: "Tranzakciós e-mailek küldése (pl. visszaigazolók, értesítők).",
                    location: "USA",
                  },
                  {
                    name: "Google Workspace (Google LLC)",
                    purpose: "E-mail kommunikáció, dokumentumkezelés.",
                    location: "USA (EU–USA adatvédelmi keretrendszer alapján)",
                  },
                  {
                    name: "PostHog, Inc.",
                    purpose: "Webanalitika — anonim látogatási adatok, eseménykövetés.",
                    location: "USA (US Cloud szerver)",
                  },
                  {
                    name: "Anthropic, PBC",
                    purpose: "AI szövegfeldolgozás — az AI-rendszer működtetéséhez szükséges mértékben.",
                    location: "USA",
                  },
                ].map((fp) => (
                  <div
                    key={fp.name}
                    className="border border-border rounded-md p-4"
                  >
                    <p className="text-fg font-medium text-sm mb-1">
                      {fp.name}
                    </p>
                    <p className="text-fg-muted text-sm">{fp.purpose}</p>
                    <p className="font-mono text-[10px] tracking-[0.05em] text-fg-faint mt-1 uppercase">
                      {fp.location}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-fg-muted text-sm mt-6">
                Az adatokat nem adjuk el harmadik félnek, és nem használjuk fel célzott reklámozásra.
              </p>
            </section>

            {/* 6. Cookie-k */}
            <section id="cookie-k" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="cookie-k">
                6. Cookie-k
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                A weboldal sütiket (cookie-kat) és hasonló technológiákat alkalmaz. A cookie-k kis méretű szöveges fájlok, amelyeket a böngészője ment el az eszközén.
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-3">
                {[
                  {
                    title: "Szükséges cookie-k",
                    desc: "A weboldal alapvető működéséhez elengedhetetlenek. Hozzájárulás nélkül is alkalmazhatók.",
                  },
                  {
                    title: "Analitikai cookie-k (PostHog)",
                    desc: "A látogatói viselkedés anonim követése a weboldal fejlesztéséhez. Hozzájáruláshoz kötöttek.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>
                      <strong className="text-fg font-medium">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-fg-muted text-sm mt-4">
                A cookie-beállításokat böngészőjében bármikor módosíthatja. A szükséges cookie-k letiltása a weboldal egyes funkcióit megzavarhatja.
              </p>
            </section>

            {/* 7. Adatmegőrzés */}
            <section id="adatmegorzest" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="adatmegorzest">
                7. Adatmegőrzés
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Az adatokat csak addig tároljuk, ameddig az szükséges:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-2">
                {[
                  "Érdeklődők és nem megvalósuló kapcsolatok adatai: legfeljebb 2 év az utolsó interakciótól.",
                  "Ügyféladatok (szerződéses jogviszony): a jogviszony megszűnésétől számított 5 év (számviteli jogszabályok alapján).",
                  "Analitikai adatok: 12 hónap, utána aggregált formában megőrizhetők.",
                  "Hírlevél-feliratkozók: a leiratkozásig, vagy legfeljebb 3 évig aktivitás hiányában.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 8. Jogok */}
            <section id="jogok" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="jogok">
                8. Az Ön jogai
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                A GDPR alapján Önt az alábbi jogok illetik meg személyes adatai kezelésével kapcsolatban:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-3">
                {[
                  {
                    title: "Hozzáférési jog",
                    desc: "Kérheti, hogy tájékoztassuk, milyen adatait kezeljük.",
                  },
                  {
                    title: "Helyesbítési jog",
                    desc: "Kérheti a pontatlan adatok javítását, hiányos adatok kiegészítését.",
                  },
                  {
                    title: "Törlési jog (elfeledtetéshez való jog)",
                    desc: "Kérheti adatai törlését, ha azok kezelésének jogalapja megszűnt.",
                  },
                  {
                    title: "Adathordozhatóság joga",
                    desc: "Géppel olvasható formátumban kérheti az Ön által megadott adatok kiadását.",
                  },
                  {
                    title: "Tiltakozási jog",
                    desc: "Jogos érdeken alapuló adatkezelés ellen tiltakozhat.",
                  },
                  {
                    title: "Panasztételi jog",
                    desc: "Panaszt tehet a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH).",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>
                      <strong className="text-fg font-medium">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-fg-muted text-sm mt-4">
                Jogait az alábbi e-mail-címen keresztül gyakorolhatja:{" "}
                <a href="mailto:hello@orma.example" className="text-fg underline underline-offset-4 decoration-border-hover hover:decoration-accent-tone transition-colors">
                  hello@orma.example
                </a>. Kérésére 30 napon belül válaszolunk.
              </p>
            </section>

            {/* 9. Biztonság */}
            <section id="biztonsag" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="biztonsag">
                9. Adatbiztonság
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Az Orma Studio megfelelő technikai és szervezési intézkedéseket alkalmaz az adatok védelme érdekében:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-2">
                {[
                  "HTTPS titkosítás minden adatátvitelnél.",
                  "Adatbázis-szintű hozzáférés-szabályozás (Row-Level Security).",
                  "API-kulcsok és titkos kulcsok biztonságos tárolása, rotációja.",
                  "Minimális jogosultság elve: minden rendszerkomponens csak a szükséges adatokhoz fér hozzá.",
                  "Rendszeres biztonsági felülvizsgálat.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-fg-muted text-sm mt-4">
                Adatsértés esetén az érintetteket és a hatóságot a jogszabályi határidőn belül értesítjük.
              </p>
            </section>

            {/* 10. Gyermekek */}
            <section id="gyermekek" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="gyermekek">
                10. Gyermekek adatai
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm">
                Az Orma Studio AI Operations szolgáltatásai kizárólag üzleti célú felhasználásra szólnak, és nem irányulnak 16 év alatti személyekre. Tudatosan nem gyűjtünk adatokat kiskorúaktól. Ha tudomásunkra jut, hogy kiskorú adatait tároljuk hozzájárulás nélkül, haladéktalanul töröljük azokat.
              </p>
            </section>

            {/* 11. Nemzetközi adattovábbítás */}
            <section id="nemzetkozi" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="nemzetkozi">
                11. Nemzetközi adattovábbítás
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                A szolgáltatás egyes komponensei — különösen a Vercel, Anthropic, Stripe és PostHog — az Egyesült Államokban működnek. Az EU-n kívüli adattovábbítás az alábbi jogalapok valamelyikén történik:
              </p>
              <ul className="text-fg-muted text-sm leading-relaxed list-none space-y-2">
                {[
                  "EU–USA adatvédelmi keretrendszer (Data Privacy Framework) szerinti megfelelőségi döntés.",
                  "Standard szerződési záradékok (SCC) — az Európai Bizottság által elfogadott formában.",
                  "A szolgáltató saját adatvédelmi tanúsítványai és garanciái.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-fg-faint mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 12. Módosítások */}
            <section id="modositasok" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="modositasok">
                12. Módosítások
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Fenntartjuk a jogot a jelen tájékoztató módosítására. Lényeges változás esetén e-mailben értesítjük az érintetteket, és a weboldalon feltüntetjük a módosítás dátumát. A folyamatos használat a módosítások elfogadását jelenti.
              </p>
              <p className="text-fg-muted text-sm">
                Ez a tájékoztató 2026. április 15-én lépett hatályba.
              </p>
            </section>

            {/* 13. Kapcsolat */}
            <section id="kapcsolat" data-fx="up" className="mb-12 scroll-mt-28">
              <LegalH2 id="kapcsolat">
                13. Kapcsolat
              </LegalH2>
              <p className="text-fg-muted leading-relaxed text-sm mb-4">
                Adatvédelemmel kapcsolatos kérdéseivel, kéréseivel forduljon hozzánk bizalommal:
              </p>
              <div className="border border-border rounded-md p-6 space-y-2">
                <p className="text-fg text-sm font-medium">Orma Studio</p>
                <p className="text-fg-muted text-sm">
                  E-mail:{" "}
                  <a href="mailto:hello@orma.example" className="text-fg underline underline-offset-4 decoration-border-hover hover:decoration-accent-tone transition-colors">
                    hello@orma.example
                  </a>
                </p>
                <p className="text-fg-muted text-sm">
                  Website:{" "}
                  <a href="https://www.orma.example" className="text-fg underline underline-offset-4 decoration-border-hover hover:decoration-accent-tone transition-colors">
                    www.orma.example
                  </a>
                </p>
              </div>
              <p className="text-fg-muted text-sm mt-6">
                Panasszal fordulhat a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH):{" "}
                <a
                  href="https://www.naih.hu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg underline underline-offset-4 decoration-border-hover hover:decoration-accent-tone transition-colors"
                >
                  www.naih.hu
                </a>
              </p>
            </section>

            {/* Back to top / navigation */}
            <div className="border-t border-border pt-8">
              <Link
                href="/"
                className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-fg-dim hover:text-fg transition-colors uppercase focus-visible:outline-none focus-visible:text-fg"
              >
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  &#8592;
                </span>
                <span className="fx-link">Vissza a főoldalra</span>
              </Link>
            </div>
          </div>
        </div>
        {/* Narrow screens: a slim dock at the bottom names the section being
            read and opens into the full list. */}
        <SectionBar
          items={sections}
          label="Tartalom"
          className="-mx-6 mt-12 md:hidden"
        />
      </div>
    </div>
  );
}
