// Schlanker fetch-Client für den Calvin Booking Service.
// Spiegelt die früheren mock-data-Funktionen, liefert jetzt aber echte Daten
// vom Backend (siehe backend/README.md für die Endpunkte).

import {
  aktuellerNutzer,
  type Belegung,
  type CateringStufe,
  type Konferenzraum,
  type Raumbuchung,
  type Standort,
} from "@/lib/domain"

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000"

/** HTTP-Fehler der API; `status` erlaubt gezieltes Behandeln (z.B. 409). */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

/** Raumdetails inkl. Standort (GET /raeume/:id). */
export interface RaumDetail extends Konferenzraum {
  standort: Standort
}

/** Buchungsdetails inkl. Raum und Standort (GET /buchungen/:id). */
export interface BuchungDetail {
  id: string
  raumId: string
  datum: string
  vonZeit: string
  bisZeit: string
  titel: string
  gebuchtVon: string
  notiz: string | null
  catering: CateringStufe | null
  raum: RaumDetail
}

async function request<T>(pfad: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE}${pfad}`, {
      headers: { "Content-Type": "application/json" },
      ...init,
    })
  } catch {
    throw new ApiError(0, "Der Booking Service ist nicht erreichbar.")
  }

  if (!res.ok) {
    const nachricht = await res
      .json()
      .then((b) => (typeof b?.message === "string" ? b.message : b?.message?.[0]))
      .catch(() => undefined)
    throw new ApiError(res.status, nachricht ?? `Anfrage fehlgeschlagen (${res.status}).`)
  }

  return res.status === 204 ? (undefined as T) : ((await res.json()) as T)
}

/** Ergänzt das im Backend nicht vorhandene `eigene`-Flag. */
function mitEigene(b: Omit<Raumbuchung, "eigene">): Raumbuchung {
  return { ...b, eigene: b.gebuchtVon === aktuellerNutzer.name }
}

// --- Standorte & Räume ------------------------------------------------------

export function getStandorte(): Promise<Standort[]> {
  return request<Standort[]>("/standorte")
}

export function getRaeume(): Promise<Konferenzraum[]> {
  return request<Konferenzraum[]>("/raeume")
}

export function getRaeumeByStandort(standortId: string): Promise<Konferenzraum[]> {
  return request<Konferenzraum[]>(`/raeume?standortId=${encodeURIComponent(standortId)}`)
}

export function getRaum(id: string): Promise<RaumDetail> {
  return request<RaumDetail>(`/raeume/${encodeURIComponent(id)}`)
}

export function getVerfuegbareRaeume(
  standortId: string,
  datum: string,
  vonZeit: string,
  bisZeit: string,
): Promise<Konferenzraum[]> {
  const q = new URLSearchParams({ standortId, datum, vonZeit, bisZeit })
  return request<Konferenzraum[]>(`/raeume/verfuegbar?${q}`)
}

export function getBelegung(raumId: string, datum: string): Promise<Belegung[]> {
  const q = new URLSearchParams({ datum })
  return request<Belegung[]>(`/raeume/${encodeURIComponent(raumId)}/belegung?${q}`)
}

// --- Buchungen --------------------------------------------------------------

/** Eigene Buchungen des aktuellen Nutzers (CLVN-022). */
export async function getMeineBuchungen(): Promise<Raumbuchung[]> {
  const q = new URLSearchParams({ gebuchtVon: aktuellerNutzer.name })
  const buchungen = await request<Omit<Raumbuchung, "eigene">[]>(`/buchungen?${q}`)
  return buchungen.map(mitEigene)
}

export function getBuchung(id: string): Promise<BuchungDetail> {
  return request<BuchungDetail>(`/buchungen/${encodeURIComponent(id)}`)
}

/** Neue Raumbuchung absenden (CLVN-019). Wirft ApiError(409) bei Konflikt. */
export async function addBuchung(neu: {
  raumId: string
  datum: string
  vonZeit: string
  bisZeit: string
  titel: string
  /** Gewählte Catering-Stufe oder null = kein Catering (CLVN-028). */
  catering?: CateringStufe | null
}): Promise<Raumbuchung> {
  const buchung = await request<Omit<Raumbuchung, "eigene">>("/buchungen", {
    method: "POST",
    body: JSON.stringify({ ...neu, gebuchtVon: aktuellerNutzer.name }),
  })
  return mitEigene(buchung)
}
