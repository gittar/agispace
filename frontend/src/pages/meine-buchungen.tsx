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
import { getMeineBuchungen, getRaum, getStandort } from "@/lib/mock-data"
import { formatDatumKurz } from "@/lib/format"

export function MeineBuchungenPage() {
  const buchungen = getMeineBuchungen()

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

      {buchungen.length === 0 ? (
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
                </TableRow>
              </TableHeader>
              <TableBody>
                {buchungen.map((b) => {
                  const raum = getRaum(b.raumId)
                  const standort = raum ? getStandort(raum.standortId) : undefined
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
