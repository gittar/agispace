// Zentrale Mock-Daten für den Calvin-Prototyp.
// Kein Backend — alle Daten werden hier im Frontend gehalten.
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
  /** true = eigene Buchung des aktuellen Nutzers */
  eigene: boolean
}

// --- Aktueller Nutzer (Persona) --------------------------------------------

export const aktuellerNutzer = {
  name: "Alex Berger",
  initialen: "AB",
  rolle: "Senior Consultant",
}

// --- Standorte (alle 8 INNOQ-Standorte) ------------------------------------

export const standorte: Standort[] = [
  { id: "monheim", name: "Monheim", land: "DE" },
  { id: "berlin", name: "Berlin", land: "DE" },
  { id: "hamburg", name: "Hamburg", land: "DE" },
  { id: "koeln", name: "Köln", land: "DE" },
  { id: "muenchen", name: "München", land: "DE" },
  { id: "offenbach", name: "Offenbach", land: "DE" },
  { id: "zuerich", name: "Zürich", land: "CH" },
  { id: "baar", name: "Baar", land: "CH" },
]

// --- Konferenzräume ---------------------------------------------------------

export const konferenzraeume: Konferenzraum[] = [
  // Köln
  { id: "koeln-rheinblick", name: "Rheinblick", standortId: "koeln", kapazitaet: 8, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "koeln-domblick", name: "Domblick", standortId: "koeln", kapazitaet: 4, ausstattung: ["TV-Bildschirm", "Videokonferenz"] },
  { id: "koeln-suedstadt", name: "Südstadt", standortId: "koeln", kapazitaet: 12, ausstattung: ["Beamer", "Whiteboard", "Flipchart", "Videokonferenz", "Telefonkonferenz"] },
  { id: "koeln-veedel", name: "Veedel", standortId: "koeln", kapazitaet: 2, ausstattung: ["TV-Bildschirm"] },

  // Berlin
  { id: "berlin-spree", name: "Spree", standortId: "berlin", kapazitaet: 10, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "berlin-fernsehturm", name: "Fernsehturm", standortId: "berlin", kapazitaet: 6, ausstattung: ["TV-Bildschirm", "Whiteboard"] },
  { id: "berlin-brandenburg", name: "Brandenburg", standortId: "berlin", kapazitaet: 20, ausstattung: ["Beamer", "Flipchart", "Videokonferenz", "Telefonkonferenz"] },

  // Hamburg
  { id: "hamburg-elbe", name: "Elbe", standortId: "hamburg", kapazitaet: 8, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "hamburg-alster", name: "Alster", standortId: "hamburg", kapazitaet: 4, ausstattung: ["TV-Bildschirm"] },
  { id: "hamburg-speicherstadt", name: "Speicherstadt", standortId: "hamburg", kapazitaet: 14, ausstattung: ["Beamer", "Whiteboard", "Flipchart", "Videokonferenz"] },

  // München
  { id: "muenchen-isar", name: "Isar", standortId: "muenchen", kapazitaet: 6, ausstattung: ["Beamer", "Videokonferenz"] },
  { id: "muenchen-eisbach", name: "Eisbach", standortId: "muenchen", kapazitaet: 10, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz", "Telefonkonferenz"] },

  // Monheim
  { id: "monheim-rheinaue", name: "Rheinaue", standortId: "monheim", kapazitaet: 12, ausstattung: ["Beamer", "Whiteboard", "Flipchart", "Videokonferenz"] },
  { id: "monheim-gaensebluemchen", name: "Gänseblümchen", standortId: "monheim", kapazitaet: 4, ausstattung: ["TV-Bildschirm", "Whiteboard"] },

  // Offenbach
  { id: "offenbach-main", name: "Main", standortId: "offenbach", kapazitaet: 8, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "offenbach-buesing", name: "Büsing", standortId: "offenbach", kapazitaet: 6, ausstattung: ["TV-Bildschirm", "Videokonferenz"] },

  // Zürich
  { id: "zuerich-limmat", name: "Limmat", standortId: "zuerich", kapazitaet: 10, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "zuerich-uetliberg", name: "Uetliberg", standortId: "zuerich", kapazitaet: 4, ausstattung: ["TV-Bildschirm"] },

  // Baar
  { id: "baar-zugersee", name: "Zugersee", standortId: "baar", kapazitaet: 8, ausstattung: ["Beamer", "Whiteboard", "Videokonferenz"] },
  { id: "baar-hoellgrotten", name: "Höllgrotten", standortId: "baar", kapazitaet: 12, ausstattung: ["Beamer", "Flipchart", "Videokonferenz", "Telefonkonferenz"] },
]

// --- Bestehende Raumbuchungen ----------------------------------------------
// Bereits vergebene Zeitfenster (für Verfügbarkeitsprüfung) sowie eigene Buchungen.
// Referenzdatum im Prototyp: um den 17.07.2026 herum.

export const buchungen: Raumbuchung[] = [
  // Köln, 17.07.2026 – belegen einzelne Räume/Zeitfenster.
  // Im Default-Slot 09:00–10:00 sind Rheinblick, Domblick und Veedel frei,
  // nur Südstadt ist ganztägig belegt (demonstriert die Verfügbarkeitsprüfung).
  { id: "b-1001", raumId: "koeln-rheinblick", datum: "2026-07-17", vonZeit: "11:00", bisZeit: "12:00", titel: "Architektur-Review", gebuchtVon: "Maren Voss", eigene: false },
  { id: "b-1002", raumId: "koeln-rheinblick", datum: "2026-07-17", vonZeit: "14:00", bisZeit: "15:30", titel: "Kunden-Call ACME", gebuchtVon: "Jonas Feld", eigene: false },
  { id: "b-1003", raumId: "koeln-suedstadt", datum: "2026-07-17", vonZeit: "09:00", bisZeit: "17:00", titel: "Team-Offsite", gebuchtVon: "Petra Kim", eigene: false },
  { id: "b-1004", raumId: "koeln-domblick", datum: "2026-07-17", vonZeit: "11:00", bisZeit: "11:30", titel: "Daily Sync", gebuchtVon: "Tim Berg", eigene: false },

  // Eigene Buchungen (für "Meine Buchungen")
  { id: "b-2001", raumId: "koeln-rheinblick", datum: "2026-07-17", vonZeit: "16:00", bisZeit: "17:00", titel: "Team-Sync Beratung", gebuchtVon: "Alex Berger", eigene: true },
  { id: "b-2002", raumId: "koeln-domblick", datum: "2026-07-22", vonZeit: "14:00", bisZeit: "15:00", titel: "Kundenworkshop Vorbereitung", gebuchtVon: "Alex Berger", eigene: true },
  { id: "b-2003", raumId: "muenchen-isar", datum: "2026-07-29", vonZeit: "10:00", bisZeit: "11:30", titel: "1:1 mit Lead", gebuchtVon: "Alex Berger", eigene: true },
  { id: "b-2004", raumId: "berlin-spree", datum: "2026-08-05", vonZeit: "13:00", bisZeit: "14:00", titel: "Retrospektive", gebuchtVon: "Alex Berger", eigene: true },
]

// --- Hilfsfunktionen --------------------------------------------------------

export function getStandort(id: string): Standort | undefined {
  return standorte.find((s) => s.id === id)
}

export function getRaum(id: string): Konferenzraum | undefined {
  return konferenzraeume.find((r) => r.id === id)
}

export function getRaeumeByStandort(standortId: string): Konferenzraum[] {
  return konferenzraeume.filter((r) => r.standortId === standortId)
}

/** Wandelt "HH:MM" in Minuten seit Mitternacht um. */
function zeitInMinuten(zeit: string): number {
  const [h, m] = zeit.split(":").map(Number)
  return h * 60 + m
}

/** Prüft, ob sich zwei Zeitfenster überschneiden. */
function ueberschneidet(vonA: string, bisA: string, vonB: string, bisB: string): boolean {
  return zeitInMinuten(vonA) < zeitInMinuten(bisB) && zeitInMinuten(vonB) < zeitInMinuten(bisA)
}

/** Alle belegten Zeitfenster eines Raums an einem Datum. */
export function getBelegteZeitfenster(raumId: string, datum: string): Raumbuchung[] {
  return buchungen
    .filter((b) => b.raumId === raumId && b.datum === datum)
    .sort((a, b) => zeitInMinuten(a.vonZeit) - zeitInMinuten(b.vonZeit))
}

/** Verfügbarkeitsprüfung (CLVN-010): ist der Raum im gewünschten Zeitraum frei? */
export function istVerfuegbar(raumId: string, datum: string, vonZeit: string, bisZeit: string): boolean {
  return !getBelegteZeitfenster(raumId, datum).some((b) =>
    ueberschneidet(vonZeit, bisZeit, b.vonZeit, b.bisZeit),
  )
}

/** Verfügbare Räume an einem Standort für ein Datum/Zeitfenster. */
export function getVerfuegbareRaeume(
  standortId: string,
  datum: string,
  vonZeit: string,
  bisZeit: string,
): Konferenzraum[] {
  return getRaeumeByStandort(standortId).filter((r) =>
    istVerfuegbar(r.id, datum, vonZeit, bisZeit),
  )
}

/** Eigene Buchungen des aktuellen Nutzers, chronologisch sortiert. */
export function getMeineBuchungen(): Raumbuchung[] {
  return buchungen
    .filter((b) => b.eigene)
    .sort((a, b) =>
      a.datum === b.datum
        ? zeitInMinuten(a.vonZeit) - zeitInMinuten(b.vonZeit)
        : a.datum.localeCompare(b.datum),
    )
}

export function getBuchung(id: string): Raumbuchung | undefined {
  return buchungen.find((b) => b.id === id)
}

let buchungsZaehler = 3000

/** Neue Raumbuchung absenden (CLVN-019). Fügt sie den Mock-Daten hinzu. */
export function addBuchung(neu: Omit<Raumbuchung, "id" | "eigene" | "gebuchtVon">): Raumbuchung {
  const buchung: Raumbuchung = {
    ...neu,
    id: `b-${buchungsZaehler++}`,
    gebuchtVon: aktuellerNutzer.name,
    eigene: true,
  }
  buchungen.push(buchung)
  return buchung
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
