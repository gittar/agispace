import { format, parseISO } from "date-fns"
import { de } from "date-fns/locale"

/** ISO "yyyy-MM-dd" → "17.07.2026" */
export function formatDatumKurz(iso: string): string {
  return format(parseISO(iso), "dd.MM.yyyy", { locale: de })
}

/** ISO "yyyy-MM-dd" → "Freitag, 17. Juli 2026" */
export function formatDatumLang(iso: string): string {
  return format(parseISO(iso), "EEEE, d. MMMM yyyy", { locale: de })
}

/** Date-Objekt → ISO "yyyy-MM-dd" */
export function toIsoDatum(date: Date): string {
  return format(date, "yyyy-MM-dd")
}
