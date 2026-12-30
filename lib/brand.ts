export const BRAND = {
  name: "Orma Studio",
  product: "AI Operations",
  fullName: "Orma Studio AI Operations",
  domain: "www.orma.example",
  tagline: "Több idő a szakmádra.",
  productPromise:
    "Olyan AI-rendszert építünk a vállalkozásod köré, amely a háttérből támogatja a működést, hogy te a szakmádra figyelhess.",
  description:
    "Havidíjas AI-rendszer szolgáltató vállalkozóknak — ügyfélszerzéshez, kiszolgáláshoz és a háttérmunkához.",
  descriptionLong:
    "Az Orma Studio AI Operations havidíjas AI-rendszert épít szolgáltató vállalkozások köré. Nem szoftvert adunk el, és nem kurzust — közös munka, amelyben együtt építjük, üzemeltetjük és csiszoljuk a vállalkozásod AI-rendszerét. A szakértelem a tiéd, a napi rutin az ügynököké.",
  pillars: [
    {
      id: "ugyfelszerzes",
      label: "Ügyfélszerzés",
      tagline: "Kiszámítható ügyfélszerzés minden hónapban.",
      description:
        "Porta ügynök a weboldalon, előszűrés és automatikus utánkövetés — hogy az érdeklődőkből valódi beszélgetés legyen.",
    },
    {
      id: "kiszolgalas",
      label: "Kiszolgálás",
      tagline: "Átlátható folyamatok új és meglévő ügyfeleidnek.",
      description:
        "Beköszöntetés, közös postafiók és egységes folyamatok — hogy minden ügyfeled ugyanazt a gondos kiszolgálást kapja.",
    },
    {
      id: "hattermukodes",
      label: "Háttérműködés",
      tagline: "Csendes, kiszámítható működés a háttérben.",
      description:
        "Az ismétlődő háttérfeladatok, a számlázás, a bevétel-követés és a havi kimutatás magától fut — hogy a szakmádra és az ügyfeleidre figyelhess.",
    },
  ],
  segments: [
    { id: "tanacsado", label: "Tanácsadó" },
    { id: "trener", label: "Tréner" },
    { id: "fotos", label: "Fotós" },
    { id: "terapeuta", label: "Terapeuta" },
    { id: "oktato", label: "Oktató" },
    { id: "alkoto", label: "Alkotó" },
  ],
  packages: [
    {
      id: "alap",
      name: "Alap",
      label: "Ügyfélszerzés, élesben",
      monthlyPrice: 120000,
      setupFee: 150000,
      priceDisplay: "120 000 Ft",
      priceDisplayWithTax: "120 000 Ft + ÁFA",
      setupDisplay: "150 000 Ft + ÁFA egyszeri beüzemelés",
      forWho: "Ha van mit eladnod, de az érdeklődők még nem érkeznek kiszámíthatóan.",
      highlight: false,
      decisionPoints: [
        "Az érdeklődők fogadása és szűrése — automatikusan, magyarul",
        "Gyors utánkövetés és értesítés, hogy egy lehetőség se vesszen el",
        "Havi kimutatás arról, honnan és hányan érkeznek",
      ],
      features: [
        "Porta ügynök — a weboldalon ő fogadja elsőként a látogatókat",
        "Érdeklődők előszűrése és rangsorolása magyar nyelven",
        "Háromlépéses, 48 órás automatikus utánkövetés",
        "Értesítés Telegramon és e-mailben 5 percen belül",
        "Havi kimutatás az érdeklődőkről, forrás és státusz szerint",
        "Havi 30 perces közös átnézés",
        "Beüzemelés, testreszabás és finomhangolás az első 30 napban",
        "E-mailes támogatás, 24 órás válaszidővel",
      ],
      sla: [
        "Porta ügynök rendelkezésre állása: 99%",
        "Értesítés új érdeklődőről 5 percen belül",
        "Havi kimutatás minden hónap 3. munkanapján",
        "E-mailes válasz 24 órán belül, munkaidőben",
      ],
      notIncluded: [
        "Ügyfél-beköszöntetés automatizálása",
        "Kommunikáció és tartalom kezelése",
        "Háttérmunka (számlázás, bevétel-követés) automatizálása",
      ],
      cta: { label: "Kezdjük az Alappal", href: "/kapcsolat?csomag=alap" },
    },
    {
      id: "novekedes",
      name: "Növekedés",
      label: "A teljes rendszer, egyben",
      monthlyPrice: 220000,
      setupFee: 250000,
      priceDisplay: "220 000 Ft",
      priceDisplayWithTax: "220 000 Ft + ÁFA",
      setupDisplay: "250 000 Ft + ÁFA egyszeri beüzemelés",
      forWho: "Ha már vannak ügyfeleid, de egyedül nehéz lépést tartani a növekedéssel.",
      highlight: true,
      decisionPoints: [
        "Minden, ami az Alapban — és mellé a teljes háttér",
        "Üzenetek, tartalom és új ügyfelek fogadása egy helyen",
        "Számlázás és bevétel-követés is rád dolgozik a háttérben",
      ],
      features: [
        "Az Alap csomag minden eleme",
        "Ügyfél-beköszöntetés — szerződés, fizetés és hozzáférések automatikusan",
        "Egy postafiók: Gmail, Instagram és Messenger egy helyen",
        "Kész válaszjavaslat minden üzenethez, a te jóváhagyásoddal",
        "Tartalomkészítés ötlettől a publikálásig, több csatornára",
        "Háttérmunka: számlázás, bevétel-követés, egyszerű ügyfélnyilvántartás",
        "Havi 60 perces stratégiai beszélgetés",
        "Negyedévente közös tervezőnap",
      ],
      sla: [
        "Az Alap csomag minden vállalása",
        "Ügyfélüzenetekre válasz 24 órán belül",
        "Tartalom-publikálás a megbeszélt ütem szerint",
        "Új ügyfél beköszöntetése 48 órán belül kész",
      ],
      notIncluded: [
        "Egyedi, csak rád szabott modulok fejlesztése",
        "Külön Slack- vagy Telegram-csatorna gyors válaszidővel",
      ],
      cta: { label: "Válasszuk a Növekedést", href: "/kapcsolat?csomag=novekedes" },
    },
  ],
  modules: [
    {
      id: "porta",
      name: "Porta ügynök",
      description:
        "A weboldalon ő fogadja elsőként a látogatókat — magyarul válaszol, és azonnal értesít Telegramon.",
      details:
        "A Porta ügynök éjjel-nappal fogadja a weboldalon érkező kérdéseket, felméri, mennyire komoly a szándék, és 5 percen belül szól neked Telegramon — végig a te hangnemedre hangolva.",
    },
    {
      id: "lead-kvalifikacio",
      name: "Érdeklődők szűrése és utánkövetése",
      description:
        "Az érdeklődők automatikus rangsorolása, háromlépéses 48 órás utánkövetés, és a hideg érdeklődők rendezett lezárása.",
      details:
        "Minden új érdeklődő pontszámot kap. Akik még nem állnak készen, automatikus utánkövetést kapnak, a komolyak pedig egyből hozzád kerülnek. Semmi nem vész el, és nincs több szétszórt táblázat.",
    },
    {
      id: "content-pipeline",
      name: "Tartalomkészítés",
      description:
        "Ötlettől a publikálásig: felvétel, leiratozás, szerkesztés, vágás és kiküldés egyszerre több csatornára.",
      details:
        "Felveszel egy videót — a rendszer leírja, megvágja, feliratot tesz rá, rövid kivágatokat készít belőle, és kiteszi YouTube-ra, Instagramra és LinkedInre. Neked csak a felvétel marad.",
    },
    {
      id: "onboarding",
      name: "Ügyfél-beköszöntetés",
      description:
        "Szerződés, fizetés, hozzáférések és üdvözlő lépések — 48 óra alatt, ember beavatkozása nélkül.",
      details:
        "Az új ügyfél a „megegyeztünk” pillanattól a „minden a kezemben van” állapotig magától végighalad. Neked csak a szerződést kell jóváhagynod.",
    },
    {
      id: "comms-hub",
      name: "Egy postafiók minden csatornának",
      description:
        "A Gmail, az Instagram és a Messenger egy felületen, kész válaszjavaslatokkal és emberi jóváhagyással.",
      details:
        "Minden csatorna egy helyen fut össze. A rendszer minden üzenetre javasol egy választ a te hangnemeden, te pedig egy kattintással jóváhagyod vagy átírod.",
    },
    {
      id: "back-office",
      name: "Háttérmunka automatizálása",
      description:
        "Számlázás, bevétel-követés, egyszerű ügyfélnyilvántartás és havi pénzügyi kimutatás — Számlázz.hu és Stripe összekötéssel.",
      details:
        "A kifizetett munkák automatikusan számlázási sorba kerülnek, a bevételi áttekintés mindig naprakész, a havi zárás pedig egyetlen mozdulat.",
    },
    {
      id: "havi-riport",
      name: "Havi kimutatás",
      description:
        "Minden hónap 3. munkanapján automatikus, személyre szabott kimutatás: érdeklődők, bevétel, a rendszer állapota.",
      details:
        "Egyetlen PDF-ben látod, mi történt az előző hónapban a vállalkozásodban. Nem kell felületeket nézegetned, és nem kell kérdezned.",
    },
  ],
  guarantees: {
    moneyBack:
      "Az első 30 napban teljes pénzvisszafizetés, ha az alap-funkciók nem működnek.",
    uptime: "Porta ügynök és a kritikus modulok rendelkezésre állása: 99%.",
    responseTime:
      "E-mailes válasz 24 órán belül, munkaidőben.",
    notGuaranteed: [
      "Több bevétel — ezt tisztességesen nem ígérhetjük meg",
      "Hogy minden gondot 24 órán belül megoldunk — ennyi idő alatt a válasz érkezik meg, a megoldás tovább tarthat",
      "Hogy az AI sosem téved — ezért minden fontos lépésnél ember hagyja jóvá",
    ],
  },
  founder: {
    name: "Minta Márton",
    email: "hello@orma.example",
    bio: "Márton vagyok. Az Orma Studióval egy dologra fókuszálok: olyan AI-rendszert építek a vállalkozásod köré, amely a háttérből támogatja a működést — hogy te a szakmádra figyelhess. Nem tanítlak és nem adok el sablonokat. Közösen megtervezzük, felépítjük és üzemeltetjük azt a rendszert, amely stabil és fenntartható marad.",
  },
} as const;
