/**
 * Central copy registry for Orma Studio AI Operations.
 *
 * Hungarian marketing copy.
 * Voice: calm, confident, precise — a premium service provider, no hype.
 * "Több idő a szakmádra."
 */

import { BRAND } from "./brand";

export const copy = {
  announcement: {
    message: "",
    cta: "",
    href: "/csomagok",
  },
  footer: {
    tagline: "AI csapatot építünk vállalkozásod köré",
    byline: "",
    copyright: "© Orma Studio",
  },
  nav: {
    ctaPrimary: { label: "Kezdjük", href: "/kapcsolat" },
    ctaSecondary: { label: "Belépés", href: "/bejelentkezes" },
  },
  home: {
    hero: {
      eyebrow: "AI-CSAPAT · HAVIDÍJAS EGYÜTTMŰKÖDÉS",
      // Kinetic headline split: lead + accent (upright) emphasis word + tail.
      // Reads as one editorial line: "AI csapatot építünk vállalkozásod köré".
      title: "AI csapatot",
      titleEmphasis: "építünk",
      titleTail: "vállalkozásod köré",
      titleMuted: "építünk vállalkozásod köré",
      subtitle:
        "Összehangolt AI-ügynökök viszik a napi rutint az érdeklődők fogadásától a havi zárásig. Te a szakmádra figyelsz, és minden fontos lépésnél te döntesz.",
      ctaPrimary: { label: "Beszéljünk", href: "/kapcsolat" },
      ctaSecondary: { label: "Demó megnyitása", href: "/demo" },
      microCopy: "Havidíjas együttműködés · 30 napos pénzvisszafizetés · nincs hűségidő",
    },
    productPreview: {
      eyebrow: "A VEZÉRLŐPULT",
      title: "Mindent látsz,",
      titleMuted: "és semmi nem megy ki nélküled",
      intro:
        "Reggel egy képernyőn látod, mit végeztek az ügynökök az éjjel, és mi vár a döntésedre. Az ügyfeleidnek szóló üzenetek csak a jóváhagyásod után mennek ki.",
      callouts: [
        {
          title: "Jóváhagyás egy kattintással",
          text: "A válaszjavaslat, a szerződés és a számla is eléd kerül, mielőtt kimegy. Jóváhagyod, vagy visszaküldöd átírásra.",
        },
        {
          title: "Élő napló minden lépésről",
          text: "Percre pontosan látod, melyik ügynök mit csinált. Nincs fekete doboz, és nincs meglepetés.",
        },
        {
          title: "Heti számok, magyarázat nélkül",
          text: "Hány érdeklődő jött, milyen gyorsan kaptak választ, mi vár számlázásra. Ugyanazok a számok, amelyekre szerződésben vállalást teszünk.",
        },
      ],
      cta: { label: "Kipróbálom a demót", href: "/demo" },
      ctaNote: "Regisztráció nélkül, mintaadatokkal — egy kattintás.",
    },
    googleIntegration: {
      eyebrow: "GOOGLE-FIÓK · EGY KATTINTÁS",
      title: "Egy kattintás,",
      titleMuted: "és minden a helyére kerül",
      description:
        "Összekötöd a Google-fiókod, és a rendszer ráépül a naptáradra, a leveleidre és a fájljaidra. A beállítást mi végezzük, te csak jóváhagyod a hozzáférést.",
      statusPill: "Fejlesztés alatt",
    },
    agentGroups: {
      eyebrow: "MIBEN SEGÍTENEK",
      title: "Négy terület,",
      titleMuted: "egy összehangolt csapat",
      intro: "Minden területen három specializált ügynök dolgozik együtt. Mindegyiknek egy dolga van, és azt pontosan csinálja.",
      groups: [
        {
          id: "lead",
          label: "Érdeklődők kezelése",
          description:
            "A Porta éjjel-nappal fogadja az érdeklődőket, az Előszűrő rangsorolja őket, az Utánkövető pedig magától jelentkezik náluk. Te már csak a komolyakkal beszélsz.",
          sampleAgents: ["Porta ügynök", "Előszűrő ügynök", "Utánkövető ügynök"],
        },
        {
          id: "kommunikacio",
          label: "Kommunikáció és kiszolgálás",
          description:
            "A Gmail, az Instagram és a Messenger egy postafiókba fut össze, és minden válaszhoz kapsz egy kész javaslatot. A beköszöntetés 48 óra alatt végigvezeti az új ügyfelet.",
          sampleAgents: [
            "Üzenet-asszisztens",
            "Beköszöntő ügynök",
            "Ügyfélszolgálati asszisztens",
          ],
        },
        {
          id: "content",
          label: "Tartalom és jelenlét",
          description:
            "Felveszed az anyagot — a rendszer leiratozza, megvágja, feliratozza, és kiteszi YouTube-ra, Instagramra és LinkedInre.",
          sampleAgents: ["Leiratozó ügynök", "Szerkesztő ügynök", "Megosztó ügynök"],
        },
        {
          id: "hatter",
          label: "Háttér és kimutatás",
          description:
            "Minden kifizetett munkát automatikusan számlázási sorba tesz, és minden hónap 3. munkanapján áttekinthető PDF-kimutatást küld.",
          sampleAgents: ["Számla-előkészítő", "Bevétel-követő", "Havi kimutatás"],
        },
      ],
    },
    outcomes: {
      eyebrow: "MÉRHETŐ VÁLLALÁSOK",
      title: "Amit számokkal",
      titleMuted: "vállalunk",
      intro: "Hangzatos százalékok helyett olyan számokat adunk, amelyeket szerződésben rögzítünk, és havonta kimutatásban mérünk.",
      note: "Minden szám szerződéses vállalás — a havi kimutatásban látod, teljesült-e.",
      stats: [
        { value: "5 perc", caption: "Vállalás", label: "értesítés új érdeklődőről" },
        { value: "48 óra", caption: "Vállalás", label: "új ügyfél beköszöntetése" },
        { value: "99%", caption: "Vállalás", label: "rendelkezésre állás" },
        { value: "30 nap", caption: "Garancia", label: "pénzvisszafizetés" },
      ],
      items: [
        {
          title: "Csak a komoly érdeklődőkre marad időd",
          how: "A Porta ügynök fogadja és rangsorolja a megkereséseket, te pedig már csak azokkal beszélsz, akik tényleg készek dolgozni veled.",
        },
        {
          title: "Az új ügyfél magától végigér a belépésen",
          how: "A rendszer 48 óra alatt kiküldi a dokumentumokat az új ügyfélnek, te csak a fontos pontokon hagyod jóvá.",
        },
        {
          title: "Egy postafiók, három csatorna",
          how: "A Gmail, az Instagram és a Messenger egy felületen fut össze — a válasz egyetlen kattintás.",
        },
        {
          title: "Heti tartalom vágás nélkül",
          how: "Felveszed az anyagot, a rendszer leiratozza, megvágja, feliratozza és kiteszi helyetted.",
        },
        {
          title: "Nem felejtődik el egyetlen számla sem",
          how: "A kifizetett munkák automatikusan számlázási sorba kerülnek a Számlázz.hu és a Stripe felé.",
        },
        {
          title: "Havi kimutatás a 3. munkanapon",
          how: "Áttekinthető PDF minden hónap elején: érdeklődők, bevétel, a rendszer állapota.",
        },
      ],
    },
    process: {
      eyebrow: "HOGYAN DOLGOZUNK EGYÜTT",
      title: "Három lépés,",
      titleMuted: "tiszta út",
      steps: [
        {
          number: "01",
          title: "Megismerkedés",
          description:
            "Egy 30 perces videóhívás: végigvesszük, honnan jönnek az ügyfeleid, és mi viszi el az idődet. Nem győzködünk, hanem kérdezünk és figyelünk.",
        },
        {
          number: "02",
          title: "Tervezés",
          description:
            "Leírjuk, melyik modul mikor lép be. Kiválasztjuk a csomagot, írásban rögzítjük a vállalásainkat, és kapsz egy konkrét tervet az első hónapra.",
        },
        {
          number: "03",
          title: "Beindítás",
          description:
            "Az első héten élesedik a Porta ügynök, az alapok 30 napon belül futnak. Onnantól havonta közösen csiszoljuk a rendszert.",
        },
      ],
    },
    pillarsDetailed: {
      eyebrow: "FÓKUSZTERÜLETEK",
      title: "Ügyfélszerzés,",
      titleMuted: "kiszolgálás, háttérmunka",
      intro: "Az érdeklődők fogadásától a havi kimutatásig — minden egyetlen összehangolt rendszerben.",
      pillars: [
        {
          id: "ugyfelszerzes",
          label: "Ügyfélszerzés",
          outcome: "Minden érdeklődő perceken belül választ kap, és rangsorolva kerül eléd.",
          agents: ["Porta Ügynök", "Előszűrő", "Utánkövető"],
          howBullets: [
            "Éjjel-nappal fogadja a látogatókat, és azonnal válaszol",
            "Minden érdeklődőt rangsorol 30 másodpercen belül",
            "Magától elindítja a háromlépéses utánkövetést",
            "Telegram-üzenetet küld, ha komoly érdeklődő érkezik",
          ],
          includedBullets: [
            "Beüzemelt Porta ügynök, a te hangnemedre hangolva",
            "Érdeklődők rangsorolása és háromlépéses utánkövetés",
            "Havi kimutatás arról, hány érdeklődőből lett valódi beszélgetés",
          ],
        },
        {
          id: "kiszolgalas",
          label: "Kiszolgálás",
          outcome: "Minden ügyfeled ugyanazt a magas színvonalú, személyes élményt kapja.",
          agents: [
            "Üzenet-asszisztens",
            "Beköszöntő ügynök",
            "Ügyfélszolgálati asszisztens",
          ],
          howBullets: [
            "A Gmail, az Instagram és a Messenger egy postafiókba fut össze",
            "Minden válaszhoz kész javaslatot ír a te hangnemeden",
            "Az új ügyfeleket 48 óra alatt végigvezeti a belépésen",
            "A visszatérő kérdéseket a tudástár alapján kezeli",
          ],
          includedBullets: [
            "Gmail, Instagram, Messenger egy postafiókban",
            "Automatikus beköszöntetés, 48 óra alatt készen",
            "Emberi jóváhagyás minden fontos lépésnél",
          ],
        },
        {
          id: "hattermukodes",
          label: "Háttérműködés",
          outcome: "A számlázás, a bevétel-követés és a havi zárás a háttérben fut, te csak jóváhagysz.",
          agents: ["Számla-előkészítő", "Bevétel-követő", "Havi kimutatás"],
          howBullets: [
            "A kifizetett munkákat magától számlázási sorba teszi",
            "Élőben mutatja a havi és negyedéves bevételt",
            "Áttekinthető PDF-et küld minden hónap 3. munkanapján",
            "Heti ellenőrzéssel jelzi a hibát, mielőtt észrevennéd",
          ],
          includedBullets: [
            "Számlázz.hu és Stripe összekötés",
            "Bevétel-áttekintés ügyfelekre bontva",
            "Automatikus havi kimutatás e-mailben",
          ],
        },
      ],
    },
    mobileApp: {
      eyebrow: "MOBILON IS VELED",
      title: "A teljes rendszer",
      titleMuted: "a tenyeredben",
      description:
        "Reggel egy rövid összegzésben látod az előző napot: hány érdeklődő jött, ki kapott választ, mi készült el. Ha változtatnál, elég egy üzenet.",
      features: [
        "Reggeli összegzés az érdeklődőkről",
        "Az ügynökök irányítása egyetlen üzenettel",
        "Heti fejlődési kimutatás",
        "Értesítés komoly érdeklődőről vagy számláról",
      ],
      statusPill: "Fejlesztés alatt",
    },
    packages: {
      eyebrow: "CSOMAGOK",
      title: "Két szint,",
      titleMuted: "egy rendszer",
      intro: "Az Alappal az ügyfélszerzést indítod be, a Növekedéssel a teljes háttér is rád dolgozik. Bármelyikkel kezdesz, később szabadon válthatsz.",
      ctaViewAll: "Részletes összehasonlítás",
    },
    configurator: {
      eyebrow: "ÁLLÍTSD ÖSSZE",
      title: "Válaszd ki,",
      titleMuted: "mire van szükséged",
      intro: "Pipáld ki a modulokat, és máris látod a havi díjat. Itt modulonként árazunk; fix csomagban kedvezőbb — azt a Csomagok oldalon nézheted meg.",
    },
    finalCta: {
      eyebrow: "ELSŐ LÉPÉS",
      title: "Nézzük meg,",
      titleMuted: "hol folyik el az időd",
      description:
        "Harminc perc, kötelezettség nélkül. Végigmegyünk a napi rutinodon, és megmondjuk, melyik két-három modul hozná a legnagyobb változást — vagy azt, ha most még nincs rá szükséged.",
      ctaPrimary: { label: "Időpontot foglalok", href: "/kapcsolat" },
      ctaSecondary: { label: "Kipróbálom a demót", href: "/demo" },
    },
    faq: {
      eyebrow: "KÉRDÉSEK",
      title: "Amire gyakran",
      titleMuted: "rákérdeznek",
      items: [
        {
          question: "Miért havidíjas és nem egyszeri projekt?",
          answer:
            "Mert egy egyszeri projekt néhány hónap alatt elavul — az AI-modellek fejlődnek, a vállalkozásod igényei változnak. Havidíjban viszont mi tartjuk karban, és hónapról hónapra pontosabbá tesszük. Neked nem kell technikai frissítésekkel foglalkoznod.",
        },
        {
          question: "Mi történik, ha felmondom?",
          answer:
            "30 napos felmondási idővel bármikor lezárhatod, nincs hűségidő. Minden hozzáférést, adatot, levelet és dokumentumot visszaadunk — a te vállalkozásod, a te adataid.",
        },
        {
          question: "Kell hozzá technikai tudás?",
          answer:
            "Nem. A rendszert mi építjük, telepítjük és üzemeltetjük. A Google-fiókod csatlakoztatása egyetlen kattintás — a technikai részt mi kezeljük, te az idődet a szakmádra fordíthatod.",
        },
        {
          question: "A versenytársaim is nálatok vannak?",
          answer:
            "Nem. Szakmánként és régiónként egy ügyfelet vállalunk, szerződésben rögzítve. Amit nálad megtanulunk, az kizárólag a te versenyelőnyöd marad.",
        },
        {
          question: "Mennyi idő, mire működik a rendszer?",
          answer:
            "Az első héten élesedik a Porta ügynök. Az alap-modulok 30 napon belül futnak. A teljes finomhangolás körülbelül 90 nap — a rendszernek tanulnia kell az ügyfeleid viselkedéséből.",
        },
        {
          question: "Mi történik, ha szabadságra megyek?",
          answer:
            "A rendszer megy tovább — fogadja az érdeklődőket, viszi az utánkövetést és a számlázást. Visszatérsz, és a Telegramon ott van minden: hány új érdeklődő jött, ki reagált, mi készült el.",
        },
        {
          question: "Bármikor válthatok csomagot?",
          answer:
            "Igen, hónap elejével bármikor válthatsz felfelé vagy lefelé. Az ügyféligényeidhez igazítjuk a rendszert, nem fordítva.",
        },
      ],
    },
  },
  szolgaltatas: {
    hero: {
      eyebrow: "SZOLGÁLTATÁS",
      title: "Három terület, hét modul —",
      titleEmphasis: "egy",
      titleTail: "rendszer",
      titleMuted: "HÉT MODUL, EGY RENDSZER",
      subtitle:
        "AI-rendszert építünk a vállalkozásod köré: az érdeklődők fogadásától a havi kimutatásig egyben viszi a háttérmunkát, hogy te a szakmádra figyelhess.",
    },
    intro: "",
    pillarsDetailed: {
      intro:
        "Az érdeklődők fogadásától a havi kimutatásig minden egyetlen, összehangolt rendszerben fut.",
    },
    modulesDetailed: {
      eyebrow: "A RENDSZER MODULJAI",
      title: "Hét modul,",
      titleMuted: "egy rendszer",
      intro:
        "Ezek a rendszer építőelemei. Hogy hány modul kerül be, a választott csomagon múlik — de mind ugyanarra az alapra épül, így később bármikor bővíthető.",
    },
    cta: {
      eyebrow: "ELSŐ LÉPÉS",
      title: "Beszéljünk",
      titleMuted: "a rendszeredről",
      description:
        "Végigjárjuk, hogyan működik most a vállalkozásod, és őszintén elmondjuk, melyik modulokkal érdemes kezdened — és melyikre nincs még szükséged.",
      ctaPrimary: { label: "Időpontot foglalok", href: "/kapcsolat" },
      ctaSecondary: { label: "Csomagok megnézése", href: "/csomagok" },
    },
  },
  csomagok: {
    hero: {
      eyebrow: "CSOMAGOK",
      title: "Válaszd ki, ami",
      titleEmphasis: "illik",
      titleTail: "hozzád",
      subtitle:
        "Két csomag, havidíjas együttműködés, egyszeri beüzemelési díjjal. Kezdd ott, ahol most tartasz — később bármikor válthatsz.",
    },
    cardsEyebrow: "MELYIK SZINT VALÓ NEKED",
    cardsTitle: "Egy döntés,",
    cardsTitleMuted: "kétféle kezdés",
    intro:
      "Két szinttel dolgozunk, mert kevesebb döntésből tisztább az indulás. Az Alappal az ügyfélszerzést indítod be; a Növekedéssel a teljes háttér is rád dolgozik.",
    comparisonEyebrow: "MI KÜLÖNBÖZIK",
    comparisonTitle: "Tétel tételre,",
    comparisonTitleMuted: "a két szint között",
    faq: {
      eyebrow: "KÉRDÉSEK",
      title: "Amire gyakran",
      titleMuted: "rákérdeznek",
      items: [
        {
          question: "Miért havidíjas és nem egyszeri projekt?",
          answer:
            "Egy egyszeri projekt néhány hónap alatt elavul. Havidíjas együttműködésben mi tartjuk karban, fejlesztjük és igazítjuk a rendszert — így nem egy szoftvert kapsz, hanem egy csapatot, amelyik gondozza.",
        },
        {
          question: "Mi történik, ha felmondom?",
          answer:
            "30 napos felmondási idővel bármikor lezárhatod, nincs hűségidő. Minden hozzáférést és adatot visszaadunk — a te vállalkozásod, a te adataid.",
        },
        {
          question: "Váltható a csomag menet közben?",
          answer:
            "Igen. Hónap elejével bármikor válthatsz felfelé vagy lefelé. Az ügyféligényeidhez igazítjuk a rendszert, nem fordítva.",
        },
        {
          question: "A versenytársaim is nálatok vannak?",
          answer:
            "Nem. Szakmánként és régiónként egyetlen ügyfelet vállalunk, szerződésben rögzítve. Amit nálad megtanulunk, az kizárólag a te előnyöd marad.",
        },
        {
          question: "Mennyi idő, mire működik?",
          answer:
            "Az első héten a Porta ügynök és az értesítések élesednek. Az alap-funkciók 30 napon belül futnak. A teljes finomhangolás körülbelül 90 nap.",
        },
        {
          question: "Milyen adatokat adok át?",
          answer:
            "A Google-fiókod, a weboldali hozzáférést a Portához, és szükség esetén a Számlázz.hu vagy a Stripe összekötését. Mindent írásban rögzítünk, és a GDPR szabályai szerint kezelünk.",
        },
        {
          question: "Kinek nem érdemes most belevágnia?",
          answer:
            "Annak, akinek még nincs kész szolgáltatása vagy állandó ügyféligénye. Ezt az első beszélgetésen őszintén elmondjuk — inkább nemet mondunk, mint hogy korán kezdjünk.",
        },
      ],
    },
    cta: {
      eyebrow: "ELSŐ LÉPÉS",
      title: "Beszéljünk",
      titleMuted: "a csomagról",
      description:
        "Kiderül, melyik csomag illik a te működésedhez — és elmondjuk, ha most még nem az a pillanat.",
      ctaPrimary: { label: "Időpontot foglalok", href: "/kapcsolat" },
      ctaSecondary: { label: "Rólunk", href: "/rolunk" },
    },
  },
  garancia: {
    hero: {
      eyebrow: "GARANCIA",
      title: "Mit vállalunk — és mit",
      titleEmphasis: "nem",
      titleTail: "",
      titleMuted: "ÉS MIT NEM",
      subtitle:
        "Amit ígérünk, számokkal mérjük. Amit nem tudunk garantálni, azt is kimondjuk.",
    },
    sla: {
      eyebrow: "VÁLLALÁSAINK",
      title: "Amit",
      titleMuted: "vállalunk",
      items: [
        {
          label: "Rendelkezésre állás",
          detail:
            "A Porta ügynök és a kritikus modulok 99%-on. Havonta mérjük, és a kimutatásban közöljük.",
        },
        {
          label: "Válaszidő",
          detail:
            "E-mailes válasz 24 órán belül, munkaidőben — mindkét csomagnál.",
        },
        {
          label: "Havi kimutatás",
          detail: "Minden hónap 3. munkanapján automatikusan, e-mailben — PDF: érdeklődők, bevétel, a rendszer állapota.",
        },
        {
          label: "Pénzvisszafizetés",
          detail:
            "Ha az első 30 napon az alap-funkciók nem teljesítik az SLA-t, teljes visszatérítés, kérdés nélkül.",
        },
      ],
    },
    notGuaranteed: {
      eyebrow: "ŐSZINTÉN",
      title: "Amit fontos",
      titleMuted: "tisztázni",
      intro:
        "Nyíltan beszélünk arról is, mit nem ígérhetünk — nemcsak arról, amit tudunk.",
      items: [
        "A rendszer a háttérmunkát viszi — a szakmai eredményt a te munkád adja.",
        "A válasz 24 órán belül mindig megérkezik — egy összetettebb feladat megoldása ennél tovább tarthat.",
        "Az AI fontos döntéseit ember hagyja jóvá — mert a megbízhatóság előrébb való a sebességnél.",
      ],
    },
    cta: {
      eyebrow: "ELSŐ LÉPÉS",
      title: "Beszéljünk",
      titleMuted: "nyíltan",
      description:
        "Végigjárjuk a konkrét vállalásokat és a korlátokat egyaránt. Semmi meglepetés.",
      ctaPrimary: { label: "Időpontot foglalok", href: "/kapcsolat" },
      ctaSecondary: { label: "Csomagok", href: "/csomagok" },
    },
  },
  rolam: {
    hero: {
      eyebrow: "RÓLUNK",
      title: "Hogy a napod a",
      titleEmphasis: "szakmádról",
      titleTail: "szóljon",
      titleMuted: "AI OPERATIONS",
      subtitle:
        "AI-rendszert építünk szolgáltató vállalkozóknak: csendben viszi a napi rutint, hogy te a szakmádra figyelhess.",
    },
    story: {
      eyebrow: "AZ IRÁNYUNK",
      title: "Miért építjük",
      titleMuted: "ezt a rendszert",
      paragraphs: [
        "Az Orma Studio AI Operations havidíjas AI-rendszer szolgáltató vállalkozásoknak. Fotósok, tanácsadók, terapeuták, oktatók, könyvelők: a munkanapjuk jelentős része adminisztrációval telik, nem a szakmájukkal.",
        "A havidíj azt jelenti, hogy mi tartjuk karban a rendszert, igazítjuk a változó igényekhez, és hónapról hónapra pontosabbá tesszük. Nem egyszeri projektet kapsz, hanem egy csapatot, amely a háttérben dolgozik.",
        "Kevesebb eszköz, kevesebb stressz, több szabadság. Nem csodát ígérünk: megtervezzük, felépítjük és üzemeltetjük azt a csendes rendszert, amely a háttérből működésben tartja a vállalkozásodat.",
      ],
    },
    process: {
      eyebrow: "HOGYAN DOLGOZUNK EGYÜTT",
      title: "Négy lépés",
      titleMuted: "a beindulásig",
      description:
        "Az első hívástól az élesben futó rendszerig — túlígéret nélkül, kiszámítható ritmusban.",
      steps: [
        {
          num: "01",
          title: "Megnézzük, hol folyik el az időd",
          desc: "Egy 30 perces hívásban végigvesszük a napi működésedet, és megkeressük, mi viszi el a legtöbb idődet.",
        },
        {
          num: "02",
          title: "Megtervezzük a rendszert",
          desc: "A három terület mentén eldöntjük, mely modulok hozzák a legnagyobb változást az első 90 napban.",
        },
        {
          num: "03",
          title: "Felépítjük és élesítjük",
          desc: "30 nap alatt élesben fut a rendszer — a te hangnemeden, az ügyfeleid nyelvén.",
        },
        {
          num: "04",
          title: "Üzemeltetjük és csiszoljuk",
          desc: "Hónapról hónapra pontosabb lesz. Te a szakmáddal foglalkozol, a rendszer a háttérben dolgozik.",
        },
      ],
    },
    valuesEyebrow: "ELVEINK",
    valuesTitle: "Elvekre épül,",
    valuesTitleMuted: "nem trendekre",
    values: [
      { value: "Szolgáltatói fókusz", label: "Csak szolgáltató vállalkozóknak dolgozunk" },
      { value: "Teljes rendszer", label: "Egy összehangolt rendszer, nem különálló eszközök egymás mellett" },
      { value: "Fenntartható", label: "Kevesebb eszköz, kevesebb stressz, több szabadság" },
    ],
    stats: {
      eyebrow: "AMIT KAPSZ",
      title: "Számokban,",
      titleMuted: "röviden",
      items: [
        { value: "12", label: "specializált ügynök, négy területen" },
        { value: "7", label: "előre felépített alapmodul" },
        { value: "30 nap", label: "pénzvisszafizetési garancia" },
      ],
    },
    cta: {
      eyebrow: "ELSŐ LÉPÉS",
      title: "Beszéljünk",
      titleMuted: "rólad",
      description:
        "Elmondod, hogyan működik most a vállalkozásod — mi viszi el az idődet, és mi az, ami a leginkább zavar. Együtt végiggondoljuk, hol tudunk valóban segíteni.",
      ctaPrimary: { label: "Időpontot foglalok", href: "/kapcsolat" },
      ctaSecondary: { label: "Csomagok", href: "/csomagok" },
    },
  },
  kapcsolat: {
    hero: {
      eyebrow: "KAPCSOLAT",
      title: "KONZULTÁCIÓ",
      titleMuted: "",
      subtitle:
        "Elmondod, hol tartasz — mi elmondjuk, miben tudunk segíteni. Egyenes beszélgetés, nyomás nélkül.",
    },
    intro:
      "Írj néhány sort a vállalkozásodról, vagy foglalj közvetlenül időpontot — ahogy kényelmesebb.",
    form: {
      nameLabel: "Név",
      emailLabel: "E-mail",
      companyLabel: "Vállalkozásod / szakterületed",
      monthlyRevenueLabel: "Havi bevétel nagyságrendje",
      monthlyRevenueOptions: [
        { value: "500k-1M", label: "500 000 – 1 000 000 Ft" },
        { value: "1M-2M", label: "1 000 000 – 2 000 000 Ft" },
        { value: "2M-5M", label: "2 000 000 – 5 000 000 Ft" },
        { value: "5M+", label: "5 000 000 Ft felett" },
      ],
      messageLabel: "Mi viszi el most a legtöbb idődet a vállalkozásban?",
      submitLabel: "Küldés",
      successMessage: "Megkaptuk — 24 órán belül válaszolunk e-mailben.",
    },
    calcom: {
      eyebrow: "VAGY FOGLALJ AZONNAL",
      title: "BESZÉLJÜNK ÉLŐBEN",
      description:
        "Ha inkább beszélnél, foglalj közvetlenül időpontot a naptárban — válaszd ki a legközelebbi szabad időt.",
      placeholder: "Cal.com widget helye",
    },
    cta: {
      eyebrow: "MÉG NEM BIZTOS?",
      title: "Nézd meg",
      titleMuted: "a csomagokat",
      description:
        "A csomagok oldalon pontosan leírjuk, melyik szint mit tartalmaz és mennyibe kerül. Nincs rejtett tétel.",
      ctaPrimary: { label: "Csomagok", href: "/csomagok" },
      ctaSecondary: { label: "Rólunk", href: "/rolunk" },
    },
  },
} as const;

export type Copy = typeof copy;
export { BRAND };
