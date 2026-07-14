import { useParams, Link } from "react-router-dom"
import { CheckCircle2, CalendarDays, Clock, MapPin, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getBuchung, getRaum, getStandort } from "@/lib/mock-data"
import { formatDatumLang } from "@/lib/format"

export function BuchungsbestaetigungPage() {
  const { buchungId } = useParams()
  const buchung = buchungId ? getBuchung(buchungId) : undefined
  const raum = buchung ? getRaum(buchung.raumId) : undefined
  const standort = raum ? getStandort(raum.standortId) : undefined

  if (!buchung || !raum) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">Diese Buchung wurde nicht gefunden.</p>
        <Button variant="outline" nativeButton={false} render={<Link to="/" />}>
          Zur Raumsuche
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg">
      <Card>
        <CardContent className="flex flex-col items-center gap-6 py-10 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
            <CheckCircle2 className="size-8 text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">Buchung bestätigt</h1>
            <p className="text-muted-foreground">
              Dein Konferenzraum ist verbindlich reserviert.
            </p>
          </div>

          <Separator />

          <dl className="w-full space-y-3 text-left text-sm">
            <div className="flex items-center gap-3">
              <Tag className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Meetingtitel</dt>
              <dd className="font-medium">{buchung.titel}</dd>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Raum</dt>
              <dd>
                {raum.name} · {standort?.name}
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Datum</dt>
              <dd>{formatDatumLang(buchung.datum)}</dd>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Zeitraum</dt>
              <dd className="tabular-nums">
                {buchung.vonZeit}–{buchung.bisZeit} Uhr
              </dd>
            </div>
          </dl>

          <Separator />

          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <Button className="flex-1" nativeButton={false} render={<Link to="/meine-buchungen" />}>
              Meine Buchungen
            </Button>
            <Button variant="outline" className="flex-1" nativeButton={false} render={<Link to="/" />}>
              Weitere Buchung
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
