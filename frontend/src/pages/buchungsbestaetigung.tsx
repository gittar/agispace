import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { CheckCircle2, CalendarDays, Clock, MapPin, Tag, UtensilsCrossed } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getBuchung, type BuchungDetail } from "@/lib/api"
import { cateringInfo } from "@/lib/domain"
import { formatDatumLang } from "@/lib/format"

export function BuchungsbestaetigungPage() {
  const { buchungId } = useParams()
  const [buchung, setBuchung] = useState<BuchungDetail | null>(null)
  const [status, setStatus] = useState<"laden" | "fehler" | "fertig">("laden")

  useEffect(() => {
    if (!buchungId) return
    let aktiv = true
    setStatus("laden")
    getBuchung(buchungId)
      .then((b) => aktiv && (setBuchung(b), setStatus("fertig")))
      .catch(() => aktiv && setStatus("fehler"))
    return () => {
      aktiv = false
    }
  }, [buchungId])

  if (status === "laden") {
    return <p className="text-muted-foreground">Buchung wird geladen …</p>
  }

  if (status === "fehler" || !buchung) {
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
                {buchung.raum.name} · {buchung.raum.standort?.name}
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
            <div className="flex items-start gap-3">
              <UtensilsCrossed className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Catering</dt>
              <dd>
                {(() => {
                  const info = cateringInfo(buchung.catering)
                  return info ? (
                    <span className="space-y-0.5">
                      <span className="block font-medium">{info.label}</span>
                      <span className="block text-xs text-muted-foreground">
                        {info.bestandteile.join(" · ")}
                      </span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground">Kein Catering</span>
                  )
                })()}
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
