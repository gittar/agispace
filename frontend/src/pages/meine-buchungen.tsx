import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { CalendarPlus, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getMeineBuchungen, getRaeume, getStandorte } from "@/lib/api"
import type { Konferenzraum, Raumbuchung, Standort } from "@/lib/domain"
import { CateringBadge } from "@/components/raum-bits"
import { formatDatumKurz } from "@/lib/format"

export function MeineBuchungenPage() {
  const [buchungen, setBuchungen] = useState<Raumbuchung[]>([])
  const [raeume, setRaeume] = useState<Map<string, Konferenzraum>>(new Map())
  const [standorte, setStandorte] = useState<Map<string, Standort>>(new Map())
  const [status, setStatus] = useState<"laden" | "fehler" | "fertig">("laden")

  useEffect(() => {
    let aktiv = true
    setStatus("laden")
    Promise.all([getMeineBuchungen(), getRaeume(), getStandorte()])
      .then(([b, r, s]) => {
        if (!aktiv) return
        setBuchungen(b)
        setRaeume(new Map(r.map((raum) => [raum.id, raum])))
        setStandorte(new Map(s.map((ort) => [ort.id, ort])))
        setStatus("fertig")
      })
      .catch(() => aktiv && setStatus("fehler"))
    return () => {
      aktiv = false
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Meine Buchungen</h1>
          <p className="mt-1 text-muted-foreground">
            Übersicht aller eigenen Raumbuchungen.
          </p>
        </div>
        <Button nativeButton={false} render={<Link to="/" />}>
          <CalendarPlus className="size-4" />
          Raum buchen
        </Button>
      </div>

      {status === "laden" ? (
        <p className="text-sm text-muted-foreground">Buchungen werden geladen …</p>
      ) : status === "fehler" ? (
        <p className="text-sm text-destructive">
          Die Buchungen konnten nicht geladen werden. Läuft der Booking Service?
        </p>
      ) : buchungen.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
          <p className="font-medium">Noch keine Buchungen</p>
          <p className="text-sm text-muted-foreground">
            Du hast bisher keinen Konferenzraum gebucht.
          </p>
        </div>
      ) : (
        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Datum</TableHead>
                  <TableHead>Zeit</TableHead>
                  <TableHead>Raum</TableHead>
                  <TableHead>Meetingtitel</TableHead>
                  <TableHead>Catering</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buchungen.map((b) => {
                  const raum = raeume.get(b.raumId)
                  const standort = raum ? standorte.get(raum.standortId) : undefined
                  return (
                    <TableRow key={b.id}>
                      <TableCell className="whitespace-nowrap font-medium tabular-nums">
                        {formatDatumKurz(b.datum)}
                      </TableCell>
                      <TableCell className="whitespace-nowrap tabular-nums text-muted-foreground">
                        {b.vonZeit}–{b.bisZeit}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-muted-foreground" />
                          {raum?.name}
                          <span className="text-muted-foreground">· {standort?.name}</span>
                        </span>
                      </TableCell>
                      <TableCell>{b.titel}</TableCell>
                      <TableCell>
                        <CateringBadge catering={b.catering} />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
