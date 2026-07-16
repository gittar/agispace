import {
  Projector,
  Tv,
  PenLine,
  Presentation,
  Video,
  Phone,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { cateringInfo, type Ausstattung, type CateringStufe } from "@/lib/domain"

const ausstattungIcon: Record<Ausstattung, LucideIcon> = {
  Beamer: Projector,
  "TV-Bildschirm": Tv,
  Whiteboard: PenLine,
  Flipchart: Presentation,
  Videokonferenz: Video,
  Telefonkonferenz: Phone,
}

/** Liste der Ausstattungsmerkmale als Badges mit Icon. */
export function AusstattungBadges({ ausstattung }: { ausstattung: Ausstattung[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {ausstattung.map((a) => {
        const Icon = ausstattungIcon[a]
        return (
          <Badge key={a} variant="secondary" className="gap-1 font-normal">
            <Icon className="size-3" />
            {a}
          </Badge>
        )
      })}
    </div>
  )
}

/** Kapazitätsangabe mit Personen-Icon. */
export function Kapazitaet({ anzahl, className }: { anzahl: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm text-muted-foreground", className)}>
      <Users className="size-4" />
      {anzahl} {anzahl === 1 ? "Person" : "Personen"}
    </span>
  )
}

/**
 * Zeigt die gewählte Catering-Stufe einer Buchung als Badge (CLVN-028).
 * Bei fehlendem Catering wird ein dezenter "Kein Catering"-Hinweis gezeigt.
 */
export function CateringBadge({ catering }: { catering: CateringStufe | null | undefined }) {
  const info = cateringInfo(catering)
  if (!info) {
    return <span className="text-sm text-muted-foreground">Kein Catering</span>
  }
  return (
    <Badge variant="secondary" className="gap-1 font-normal">
      <UtensilsCrossed className="size-3" />
      {info.label}
    </Badge>
  )
}

/** Verfügbarkeitsanzeige (CLVN-010) als farbiger Status-Badge. */
export function VerfuegbarBadge({ verfuegbar }: { verfuegbar: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 font-medium",
        verfuegbar
          ? "border-emerald-600/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
          : "border-red-600/30 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          verfuegbar ? "bg-emerald-600" : "bg-red-600",
        )}
      />
      {verfuegbar ? "Verfügbar" : "Belegt"}
    </Badge>
  )
}
