// Domänentypen, Konstanten und reine (netzwerkfreie) Helfer für Calvin.
// Die Datenbeschaffung liegt in `@/lib/api`.
// Begriffe gemäß Glossar (Standort, Konferenzraum, Ausstattung, Raumbuchung, ...).

export type Land = "DE" | "CH"

export interface Standort {
  id: string
  name: string
  land: Land
}

// Ausstattungsmerkmale eines Konferenzraums
export type Ausstattung =
  | "Beamer"
  | "TV-Bildschirm"
  | "Whiteboard"
  | "Flipchart"
  | "Videokonferenz"
  | "Telefonkonferenz"

export interface Konferenzraum {
  id: string
  name: string
  standortId: string
  kapazitaet: number
  ausstattung: Ausstattung[]
}

/**
 * Aufeinander aufbauende Catering-Stufen einer Raumbuchung (CLVN-028).
 * Pro Buchung ist genau eine Stufe wählbar – oder keine (`null`).
 */
export type CateringStufe = "GETRAENKE" | "SNACKS" | "VERPFLEGUNG"

/** Beschreibung einer Catering-Stufe für die Anzeige und Auswahl. */
export interface CateringStufeInfo {
  stufe: CateringStufe
  /** Kurzbezeichnung, z.B. für Badges und Tabellen. */
  label: string
  /** Was diese Stufe zusätzlich zur vorherigen enthält. */
  zusatz: string
  /** Vollständige Bestandteile dieser Stufe (inkl. vorheriger Stufen). */
  bestandteile: string[]
}

/**
 * Die drei Catering-Stufen in aufsteigender Reihenfolge (CLVN-029 → 031).
 * Jede Stufe schließt die Bestandteile der vorherigen Stufen mit ein.
 */
export const cateringStufen: readonly CateringStufeInfo[] = [
  {
    stufe: "GETRAENKE",
    label: "Getränke",
    zusatz: "Kalte und warme Getränke",
    bestandteile: ["Kalte Getränke", "Warme Getränke"],
  },
  {
    stufe: "SNACKS",
    label: "Getränke & Snacks",
    zusatz: "Zusätzlich Kekse und Obstschälchen",
    bestandteile: ["Kalte Getränke", "Warme Getränke", "Kekse", "Obstschälchen"],
  },
  {
    stufe: "VERPFLEGUNG",
    label: "Getränke & Verpflegung",
    zusatz: "Zusätzlich diverse Kuchen und Wraps",
    bestandteile: [
      "Kalte Getränke",
      "Warme Getränke",
      "Kekse",
      "Obstschälchen",
      "Diverse Kuchen",
      "Wraps",
    ],
  },
] as const

/** Liefert die Info zu einer Catering-Stufe (oder undefined bei null). */
export function cateringInfo(stufe: CateringStufe | null | undefined): CateringStufeInfo | undefined {
  return stufe ? cateringStufen.find((s) => s.stufe === stufe) : undefined
}

export interface Raumbuchung {
  id: string
  raumId: string
  /** ISO-Datum, z.B. "2026-07-17" */
  datum: string
  /** Startzeit "HH:MM" */
  vonZeit: string
  /** Endzeit "HH:MM" */
  bisZeit: string
  titel: string
  gebuchtVon: string
  /** Gewählte Catering-Stufe oder null = kein Catering (CLVN-028). */
  catering: CateringStufe | null
  /** true = eigene Buchung des aktuellen Nutzers */
  eigene: boolean
}

/** Belegtes Zeitfenster eines Raums (Teilmenge einer Raumbuchung). */
export interface Belegung {
  id: string
  vonZeit: string
  bisZeit: string
  titel: string
  gebuchtVon: string
}

// --- Aktueller Nutzer (Persona) --------------------------------------------

export const aktuellerNutzer = {
  name: "Alex Berger",
  initialen: "AB",
  rolle: "Senior Consultant",
}

// --- Zeit-Helfer ------------------------------------------------------------

/** Wandelt "HH:MM" in Minuten seit Mitternacht um. */
export function zeitInMinuten(zeit: string): number {
  const [h, m] = zeit.split(":").map(Number)
  return h * 60 + m
}

/** Prüft, ob sich zwei Zeitfenster überschneiden. */
export function ueberschneidet(vonA: string, bisA: string, vonB: string, bisB: string): boolean {
  return zeitInMinuten(vonA) < zeitInMinuten(bisB) && zeitInMinuten(vonB) < zeitInMinuten(bisA)
}

/**
 * Verfügbarkeitsprüfung (CLVN-010) auf einer bereits geladenen Belegungsliste.
 * Reaktiv gegenüber Von/Bis-Änderungen, ohne den Server erneut zu befragen.
 */
export function istVerfuegbar(belegung: Belegung[], vonZeit: string, bisZeit: string): boolean {
  return !belegung.some((b) => ueberschneidet(vonZeit, bisZeit, b.vonZeit, b.bisZeit))
}

// --- Kapazitäts-Filter ------------------------------------------------------
// Auswahl-Optionen für den Kapazitätsfilter der Raumsuche.
// Die Bänder sind lückenlos, sodass jede Raumgröße genau einem Band zugeordnet wird.

export const kapazitaetsFilter = [
  { value: "alle", label: "Alle Größen" },
  { value: "2", label: "2 Personen" },
  { value: "4", label: "4 Personen" },
  { value: "8-10", label: "8–10 Personen" },
  { value: "12+", label: "12+ Personen" },
] as const

export type KapazitaetsFilter = (typeof kapazitaetsFilter)[number]["value"]

/** Prüft, ob eine Raumkapazität zum gewählten Filter-Band passt. */
export function passtKapazitaet(kapazitaet: number, filter: string): boolean {
  switch (filter) {
    case "2":
      return kapazitaet <= 3
    case "4":
      return kapazitaet >= 4 && kapazitaet <= 7
    case "8-10":
      return kapazitaet >= 8 && kapazitaet <= 11
    case "12+":
      return kapazitaet >= 12
    default:
      return true
  }
}

// Auswahl-Optionen für Zeit-Dropdowns (Viertelstunden-Raster 07:00–20:00)
export const zeitOptionen: string[] = (() => {
  const slots: string[] = []
  for (let h = 7; h <= 20; h++) {
    for (const m of [0, 15, 30, 45]) {
      slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`)
    }
  }
  return slots
})()
