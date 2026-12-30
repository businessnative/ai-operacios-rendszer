# AI operációs rendszer

Egy havidíjas AI-szolgáltatás teljes weboldala és vezérlőpultja, az **Orma
Studio** nevű kitalált cég példáján. A látogató végignézheti az ajánlatot, majd
belépés nélkül kipróbálhatja a vezérlőpultot, ahol az AI-ügynökök munkája és a
jóváhagyásra váró lépések látszanak.

## Mi van benne

- **Bemutató oldalak:** főoldal, szolgáltatás, csomagok, garancia, rólunk, tudástár, kapcsolat, kérdőív.
- **Demó vezérlőpult** (`/demo`): ügynökök, jóváhagyási sor, napló, bekötött fiókok, számlázás, beállítások. A mintaadatok a böngésző memóriájában élnek, semmi nem megy ki.
- **Belépés és regisztráció** Supabase-zel. Kulcs nélkül is megnyílnak az oldalak, a belépéshez viszont saját projekt kell.
- **Kapcsolatűrlap** e-mailes és Telegram-értesítéssel, próbálkozási korláttal.

Az ügynökök ebben a változatban szemléltető adatok. Az AI-modellt és a külső
fiókokat (Gmail, Instagram, számlázó) a saját rendszeredhez neked kell bekötni.

## Futtatás

Node.js 20.9 vagy újabb kell hozzá.

```bash
npm install
npm run dev
```

Az oldal a `http://localhost:3000` címen nyílik meg, a vezérlőpult a
`http://localhost:3000/demo` címen.

## Beállítások

Másold a `.env.example` fájlt `.env.local` néven, és töltsd ki azt, amelyikre
szükséged van.

| Változó | Mire kell |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | belépés, regisztráció, jelszócsere |
| `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | az űrlap e-mailben érkezik meg |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_ID` | az űrlap Telegramon érkezik meg |
| `SITE_URL` | a nyilvános cím, ha az oldal proxy mögött fut |

Értesítési csatorna nélkül az űrlap hibaüzenetet ad, és a kapcsolati e-mail-címet
mutatja.

## Hol mit találsz

- `lib/brand.ts`: név, csomagok, árak, modulok, garancia
- `lib/copy.ts`: az oldalak szövegei
- `lib/lead.ts`: kapcsolati e-mail-cím és időpontfoglaló link
- `components/dashboard/data.ts`: a demó mintaadatai
- `styles/globals.css`: színek és betűk
- `components/fx/`: mozgások, köztük a háttér jelhálója

## Élesítés előtt

- A név, az árak, a vállalások és az elérhetőségek mintaadatok. Cseréld le mindet a sajátodra, és csak olyat vállalj, amit teljesíteni tudsz.
- Az adatkezelési tájékoztató minta. A saját adataiddal és a valóban használt szolgáltatókkal kell átírni, és érdemes jogásszal átnézetni. ÁSZF és cookie-nyilatkozat nincs benne.
- A vezérlőpult mögött nincs adatbázis. Belépés után nagyrészt üres, a mintaadatok csak a demóban látszanak. A saját adataidat neked kell bekötni.
- A demóba bárki beléphet, ezért oda valódi adat ne kerüljön.
- Az űrlap próbálkozási korlátja egyetlen szerverpéldány memóriájában él, és kijátszható. Éles oldalon a tárhely saját korlátját is kapcsold be.

## Építsd meg a sajátodat az AI-modelleddel

Töltsd le vagy klónozd a repót, nyisd meg a mappát az AI-fejlesztőeszközödben, és másold be ezt a kérést.

```text
Olvasd el a README.md és az AGENTS.md fájlt, és indítsd el a projektet.
Ebből szeretnék saját változatot. Előbb kérdezz ki, egyszerre egy kérdéssel.
Ezekre térj ki: a szolgáltatásod neve, kinek segítesz, a csomagok és az árak, mit vállalsz, melyik ügynökök dolgoznak, és hol foglalhatnak időpontot.
Utána cseréld le a mintaadatokat az enyémekre, és futtasd le az ellenőrzést.
Ne találj ki ügyfélvéleményt, eredményt vagy számot. Ami hiányzik, azt kérdezd meg.
A végén mutasd meg az oldalt böngészőben, számítógépes és mobilos méretben is.
```

Ezeket a fájlokat érdemes először átírni: `lib/brand.ts`, `lib/copy.ts`, `lib/lead.ts`, `components/dashboard/data.ts`, `styles/globals.css`.

## Licenc

A kód az MIT licenc szerint szabadon használható és módosítható, lásd a `LICENSE` fájlt. A betűkre a saját licencük vonatkozik.
