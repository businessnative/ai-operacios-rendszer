/**
 * Sample data for the demo dashboard. Everything here is sample data
 * for a fictional business, so the interactions have something to act on.
 * Nothing is sent anywhere; the state lives in memory (components/dashboard/store).
 */

export type AgentArea = "Érdeklődők" | "Kiszolgálás" | "Háttér";
export type AgentBaseStatus = "fut" | "vár" | "kész";

export interface AgentDef {
  id: string;
  name: string;
  area: AgentArea;
  status: AgentBaseStatus;
  /** Minutes before "now" when the agent last acted (drives the "2 perce" label). */
  lastMin: number;
  role: string;
  /** Last actions, newest first. `min` = minutes before now; `label` overrides the clock. */
  recent: { min?: number; label?: string; text: string }[];
  /** Operations per day over the last 7 days, oldest first (sample). */
  week: number[];
}

export const AGENTS: AgentDef[] = [
  {
    id: "porta",
    name: "Porta",
    area: "Érdeklődők",
    status: "fut",
    lastMin: 2,
    role: "A weboldalon ő fogadja elsőként a látogatókat, és magyarul válaszol.",
    recent: [
      { min: 120, text: "Beszélgetés a weboldalon — céges portréfotózás" },
      { label: "tegnap 17:40", text: "Időpontkérés továbbadva az Előszűrőnek" },
      { label: "tegnap 11:05", text: "Árajánlat-kérés rögzítve" },
    ],
    week: [12, 9, 14, 11, 16, 6, 8],
  },
  {
    id: "eloszuro",
    name: "Előszűrő",
    area: "Érdeklődők",
    status: "fut",
    lastMin: 2,
    role: "Minden új érdeklődőt rangsorol, hogy a komolyak kerüljenek eléd.",
    recent: [
      { min: 120, text: "Új érdeklődő rangsorolva: magas szándék" },
      { label: "tegnap 17:41", text: "Érdeklődő rangsorolva, közepes szándék" },
      { label: "tegnap 11:06", text: "Hiányzó adat bekérve az érdeklődőtől" },
    ],
    week: [7, 6, 9, 8, 10, 3, 5],
  },
  {
    id: "utankoveto",
    name: "Utánkövető",
    area: "Érdeklődők",
    status: "vár",
    lastMin: 119,
    role: "Válaszjavaslatot ír, és magától jelentkezik azoknál, akik még nem döntöttek.",
    recent: [
      { min: 119, text: "Válaszjavaslat előkészítve, jóváhagyásra vár" },
      { label: "tegnap 16:00", text: "Második emlékeztető elküldve" },
      { label: "tegnap 09:30", text: "Első utánkövető levél elküldve" },
    ],
    week: [4, 5, 3, 6, 5, 1, 2],
  },
  {
    id: "bekoszonto",
    name: "Beköszöntő",
    area: "Kiszolgálás",
    status: "fut",
    lastMin: 72,
    role: "Az új ügyfelet végigvezeti a szerződésen, a fizetésen és a hozzáféréseken.",
    recent: [
      { min: 72, text: "Üdvözlő csomag kiküldve — Lendület Kft." },
      { label: "tegnap 14:20", text: "Hozzáférések beállítva az új ügyfélnek" },
      { label: "tegnap 14:05", text: "Kérdőív kiküldve" },
    ],
    week: [2, 0, 3, 1, 2, 0, 1],
  },
  {
    id: "szamla",
    name: "Számla-előkészítő",
    area: "Háttér",
    status: "vár",
    lastMin: 44,
    role: "A kifizetett munkákat számlázási sorba teszi, te csak jóváhagyod.",
    recent: [
      { min: 44, text: "3 kifizetett munka számlázási sorba téve" },
      { label: "tegnap 18:00", text: "Kifizetések egyeztetve a Stripe-pal" },
      { label: "tegnap 08:00", text: "Napi ellenőrzés rendben" },
    ],
    week: [1, 2, 0, 2, 1, 0, 3],
  },
  {
    id: "kimutatas",
    name: "Havi kimutatás",
    area: "Háttér",
    status: "kész",
    lastMin: 12,
    role: "Összesíti a hónapot, és a 3. munkanapon elküldi a kimutatást.",
    recent: [
      { min: 12, text: "A havi összesítő elkészült és elküldve" },
      { label: "tegnap 07:00", text: "Heti számok frissítve" },
      { label: "hétfő 07:00", text: "Heti számok frissítve" },
    ],
    week: [1, 1, 1, 1, 1, 0, 2],
  },
];

export const AGENT_AREAS: AgentArea[] = ["Érdeklődők", "Kiszolgálás", "Háttér"];

export interface Approval {
  id: string;
  agentId: string;
  agent: string;
  title: string;
  detail: string;
  /** Activity-log line written when the item is approved. */
  approvedText: string;
  edited?: boolean;
}

export const APPROVALS: Approval[] = [
  {
    id: "a1",
    agentId: "utankoveto",
    agent: "Utánkövető",
    title: "Válasz Szabó Rékának",
    detail:
      "„Köszönöm a megkeresést! A céges portréfotózásra jövő héten kedden és csütörtökön van szabad időpontom…”",
    approvedText: "Jóváhagytad, a válasz elment Szabó Rékának",
  },
  {
    id: "a2",
    agentId: "bekoszonto",
    agent: "Beköszöntő",
    title: "Szerződés kiküldése — Lendület Kft.",
    detail:
      "Havidíjas megállapodás, 2 oldal, a tavaly használt sablon alapján. Aláírás után automatikusan indul a díjbekérő.",
    approvedText: "Jóváhagytad, a szerződés kiment a Lendület Kft.-nek",
  },
  {
    id: "a3",
    agentId: "szamla",
    agent: "Számla-előkészítő",
    title: "3 számla a Számlázz.hu-ba",
    detail: "Összesen 184 500 Ft. Mindhárom kifizetett munka, a tételek egyeztetve a Stripe-pal.",
    approvedText: "Jóváhagytad, 3 számla átadva a Számlázz.hu-nak",
  },
];

export interface LogEntry {
  id: string;
  /** "HH:MM" */
  time: string;
  agent: string;
  text: string;
}

/** The day's log so far, newest first. `min` = minutes before now. */
export const ACTIVITY_SEED: { min: number; agent: string; text: string }[] = [
  { min: 12, agent: "Havi kimutatás", text: "A havi összesítő elkészült és elküldve" },
  { min: 44, agent: "Számla-előkészítő", text: "3 kifizetett munka számlázási sorba téve" },
  { min: 72, agent: "Beköszöntő", text: "Üdvözlő csomag kiküldve — Lendület Kft." },
  { min: 119, agent: "Utánkövető", text: "Válaszjavaslat előkészítve, jóváhagyásra vár" },
  { min: 120, agent: "Előszűrő", text: "Új érdeklődő rangsorolva: magas szándék" },
  { min: 120, agent: "Porta", text: "Beszélgetés a weboldalon — céges portréfotózás" },
];

/** Sample lines the live log cycles through while the overview is on screen. */
export const ACTIVITY_POOL: { agentId: string; agent: string; text: string }[] = [
  { agentId: "porta", agent: "Porta", text: "Új beszélgetés a weboldalon, időpontot kérnek" },
  { agentId: "eloszuro", agent: "Előszűrő", text: "Érdeklődő rangsorolva, közepes szándék" },
  { agentId: "utankoveto", agent: "Utánkövető", text: "Emlékeztető ütemezve holnap 9 órára" },
  { agentId: "porta", agent: "Porta", text: "Kérdés megválaszolva az árakról" },
  { agentId: "bekoszonto", agent: "Beköszöntő", text: "Kérdőív kiküldve az új ügyfélnek" },
  { agentId: "szamla", agent: "Számla-előkészítő", text: "Kifizetés egyeztetve a Stripe-pal" },
  { agentId: "eloszuro", agent: "Előszűrő", text: "Hiányzó adat bekérve az érdeklődőtől" },
  { agentId: "kimutatas", agent: "Havi kimutatás", text: "Heti számok frissítve" },
];

export interface TemplateDef {
  id: string;
  title: string;
  description: string;
  area: AgentArea;
}

export const TEMPLATES: TemplateDef[] = [
  {
    id: "t-kereso",
    title: "Érdeklődő-kereső ügynök",
    description: "Célcsoport-kutatás és érdeklődők szűrése Google Maps, LinkedIn és Instagram alapján.",
    area: "Érdeklődők",
  },
  {
    id: "t-utankoveto",
    title: "Utánkövető ügynök",
    description: "Személyre szabott e-mail-sorozatok, emlékeztetők és automatikus utánkövetés.",
    area: "Érdeklődők",
  },
  {
    id: "t-kimutatas",
    title: "Kimutatás ügynök",
    description: "Napi és heti összesítők, kimutatások és a vezérlőpult frissítése.",
    area: "Háttér",
  },
];

export interface AccountDef {
  id: string;
  name: string;
  /** What the connection is used for. */
  use: string;
  /** Connected in the sample workspace from the start. */
  connected: boolean;
}

export const ACCOUNTS: AccountDef[] = [
  { id: "google", name: "Google", use: "Levelezés, naptár, táblázatok", connected: true },
  { id: "youtube", name: "YouTube", use: "Videók és hozzászólások", connected: false },
  { id: "instagram", name: "Instagram", use: "Üzenetek és bejegyzések", connected: false },
  { id: "facebook", name: "Facebook", use: "Messenger és oldal", connected: false },
  { id: "linkedin", name: "LinkedIn", use: "Üzenetek és bejegyzések", connected: false },
  { id: "szamlazz", name: "Szamlazz.hu", use: "Számlák előkészítése", connected: false },
];

/* ---- Time helpers (client only — call from effects / event handlers) ---- */

const CLOCK = new Intl.DateTimeFormat("hu-HU", { hour: "2-digit", minute: "2-digit" });

export function clock(date: Date): string {
  return CLOCK.format(date);
}

export function minutesAgo(now: number, min: number): string {
  return clock(new Date(now - min * 60_000));
}

/** "éppen most" / "3 perce" / "2 órája" from a millisecond difference. */
export function relative(ms: number): string {
  const min = Math.floor(ms / 60_000);
  if (min < 1) return "éppen most";
  if (min < 60) return `${min} perce`;
  const h = Math.floor(min / 60);
  return `${h} órája`;
}
