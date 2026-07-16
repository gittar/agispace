import { useEffect, useState } from "react"
import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom"
import { toast } from "sonner"
import { ArrowLeft, CalendarDays, Clock, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AusstattungBadges, Kapazitaet, VerfuegbarBadge } from "@/components/raum-bits"
import { addBuchung, getBelegung, getRaum, ApiError, type RaumDetail } from "@/lib/api"
import {
  istVerfuegbar,
  zeitOptionen,
  type Belegung,
} from "@/lib/domain"
import { formatDatumLang } from "@/lib/format"

const DEFAULTS = { datum: "2026-07-17", von: "09:00", bis: "10:00" }

export function RaumDetailsPage() {
  const { raumId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const datum = params.get("datum") ?? DEFAULTS.datum

  const [raum, setRaum] = useState<RaumDetail | null>(null)
  const [belegt, setBelegt] = useState<Belegung[]>([])
  const [status, setStatus] = useState<"laden" | "fehler" | "fertig">("laden")

  const [von, setVon] = useState(params.get("von") ?? DEFAULTS.von)
  const [bis, setBis] = useState(params.get("bis") ?? DEFAULTS.bis)
  const [titel, setTitel] = useState("")
  const [sendet, setSendet] = useState(false)

  useEffect(() => {
    if (!raumId) return
    let aktiv = true
    setStatus("laden")
    Promise.all([getRaum(raumId), getBelegung(raumId, datum)])
      .then(([r, b]) => {
        if (!aktiv) return
        setRaum(r)
        setBelegt(b)
        setStatus("fertig")
      })
      .catch(() => aktiv && setStatus("fehler"))
    return () => {
      aktiv = false
    }
  }, [raumId, datum])

  const zeitraumUngueltig = von >= bis
  const verfuegbar = !zeitraumUngueltig && istVerfuegbar(belegt, von, bis)
  const kannBuchen = verfuegbar && titel.trim().length > 0 && !sendet

  async function absenden() {
    if (!kannBuchen || !raum) return
    setSendet(true)
    try {
      const buchung = await addBuchung({
        raumId: raum.id,
        datum,
        vonZeit: von,
        bisZeit: bis,
        titel: titel.trim(),
      })
      navigate(`/buchung/${buchung.id}`)
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        toast.error("Der Raum ist in diesem Zeitraum bereits belegt.")
        // Belegung neu laden, damit die Anzeige den Konflikt widerspiegelt.
        if (raumId) getBelegung(raumId, datum).then(setBelegt).catch(() => {})
      } else {
        toast.error("Die Buchung konnte nicht angelegt werden. Bitte erneut versuchen.")
      }
      setSendet(false)
    }
  }

  if (status === "laden") {
    return <p className="text-muted-foreground">Raum wird geladen …</p>
  }

  if (status === "fehler" || !raum) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">Dieser Konferenzraum wurde nicht gefunden.</p>
        <Button variant="outline" nativeButton={false} render={<Link to="/" />}>
          <ArrowLeft className="size-4" />
          Zurück zur Suche
        </Button>
      </div>
    )
  }

  const standort = raum.standort

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          to={`/?standort=${raum.standortId}&datum=${datum}&von=${von}&bis=${bis}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Zurück zur Suche
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{raum.name}</h1>
          <p className="mt-1 text-muted-foreground">Standort {standort?.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        {/* Raum-Informationen */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ausstattung &amp; Kapazität</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Kapazitaet anzahl={raum.kapazitaet} className="text-base text-foreground" />
              <AusstattungBadges ausstattung={raum.ausstattung} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Belegte Zeitfenster</CardTitle>
              <CardDescription>{formatDatumLang(datum)}</CardDescription>
            </CardHeader>
            <CardContent>
              {belegt.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  An diesem Tag sind noch keine Zeitfenster belegt.
                </p>
              ) : (
                <ul className="space-y-2">
                  {belegt.map((b) => (
                    <li
                      key={b.id}
                      className="flex items-center gap-3 rounded-md border bg-muted/40 px-3 py-2 text-sm"
                    >
                      <Clock className="size-4 text-muted-foreground" />
                      <span className="font-medium tabular-nums">
                        {b.vonZeit}–{b.bisZeit}
                      </span>
                      <span className="text-muted-foreground">{b.titel}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Buchungsformular */}
        <Card className="h-fit lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle className="text-base">Raum buchen</CardTitle>
            <CardDescription className="flex items-center gap-1.5">
              <CalendarDays className="size-4" />
              {formatDatumLang(datum)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Von</Label>
                <Select value={von} onValueChange={(v) => v && setVon(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {zeitOptionen.map((z) => (
                      <SelectItem key={z} value={z}>
                        {z}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Bis</Label>
                <Select value={bis} onValueChange={(v) => v && setBis(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {zeitOptionen.map((z) => (
                      <SelectItem key={z} value={z}>
                        {z}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Verfügbarkeitsanzeige (CLVN-010) */}
            {zeitraumUngueltig ? (
              <p className="flex items-center gap-1.5 text-sm text-destructive">
                <Info className="size-4" />
                Die Endzeit muss nach der Startzeit liegen.
              </p>
            ) : (
              <div className="flex items-center justify-between rounded-md border px-3 py-2">
                <span className="text-sm text-muted-foreground">Verfügbarkeit</span>
                <VerfuegbarBadge verfuegbar={verfuegbar} />
              </div>
            )}

            <Separator />

            <div className="space-y-1.5">
              <Label htmlFor="titel">Meetingtitel</Label>
              <Input
                id="titel"
                placeholder="z. B. Team-Sync Beratung"
                value={titel}
                onChange={(e) => setTitel(e.target.value)}
              />
            </div>

            <Button className="w-full" disabled={!kannBuchen} onClick={absenden}>
              {sendet ? "Wird gebucht …" : "Buchung absenden"}
            </Button>
            {!verfuegbar && !zeitraumUngueltig && (
              <p className="text-center text-xs text-muted-foreground">
                Im gewählten Zeitraum ist der Raum bereits belegt.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
