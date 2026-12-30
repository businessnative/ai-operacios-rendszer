export const NAV = {
  main: [
    { label: "Szolgáltatás", href: "/szolgaltatas" },
    { label: "Csomagok", href: "/csomagok" },
    { label: "Garancia", href: "/garancia" },
    { label: "Rólunk", href: "/rolunk" },
  ],
  company: [
    { label: "Rólunk", href: "/rolunk" },
    { label: "Kapcsolat", href: "/kapcsolat" },
  ],
  footer: {
    szolgaltatas: [
      { label: "Szolgáltatás", href: "/szolgaltatas" },
      { label: "Csomagok", href: "/csomagok" },
      { label: "Tudástár", href: "/tudas" },
    ],
    csomagok: [
      { label: "Alap — Ügyfélszerzés", href: "/csomagok#alap" },
      { label: "Növekedés — A teljes rendszer", href: "/csomagok#novekedes" },
    ],
    vallalkozas: [
      { label: "Rólunk", href: "/rolunk" },
      { label: "Kapcsolat", href: "/kapcsolat" },
      { label: "Kérdőív", href: "/kerdoiv" },
      { label: "Demó vezérlőpult", href: "/demo" },
    ],
    joginyilatkozatok: [
      { label: "Adatkezelés", href: "/adatvedelmi" },
      { label: "ÁSZF", href: "/aszf" },
      { label: "Cookie nyilatkozat", href: "/cookie" },
      { label: "Garancia", href: "/garancia" },
    ],
  },
  // Your own profiles, e.g. { label: "YouTube", href: "https://…" }
  social: [] as { label: string; href: string }[],
} as const;
