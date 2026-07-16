/**
 * Hilfsfunktionen für die Umrechnung des Frontend-Zeitformats
 * (datum "YYYY-MM-DD" + "HH:MM") in Zeitpunkte.
 */

const DATUM_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ZEIT_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export function istGueltigesDatum(datum: string): boolean {
  return DATUM_REGEX.test(datum);
}

export function istGueltigeZeit(zeit: string): boolean {
  return ZEIT_REGEX.test(zeit);
}

/** Wandelt "HH:MM" in Minuten seit Mitternacht um. */
export function zeitInMinuten(zeit: string): number {
  const [h, m] = zeit.split(':').map(Number);
  return h * 60 + m;
}

/**
 * Baut einen absoluten Zeitpunkt aus Datum und Uhrzeit.
 * Interpretiert die Angaben als UTC, damit der Vergleich deterministisch
 * und unabhängig von der Server-Zeitzone ist.
 */
export function toZeitpunkt(datum: string, zeit: string): Date {
  return new Date(`${datum}T${zeit}:00.000Z`);
}
