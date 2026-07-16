import { useEffect, useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { CalendarIcon, ArrowRight, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { AusstattungBadges, Kapazitaet, VerfuegbarBadge } from "@/components/raum-bits"
import { getStandorte, getVerfuegbareRaeume } from "@/lib/api"
import {
  passtKapazitaet,
  kapazitaetsFilter,
  zeitOptionen,
  type Konferenzraum,
  type Standort,
} from "@/lib/domain"
import { formatDatumKurz, formatDatumLang, toIsoDatum } from "@/lib/format"
import { parseISO } from "date-fns"
import { de as deLocale } from "date-fns/locale"

// Standard-Suchwerte (passen zu den Seed-Buchungen am 17.07.2026 in Köln)
const DEFAULTS = {
  standort: "koeln",
  datum: "2026-07-17",
  von: "09:00",
  bis: "10:00",
  kapazitaet: "alle",
}

export function RaumsuchePage() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()

  const standortId = params.get("standort") ?? DEFAULTS.standort
  const datum = params.get("datum") ?? DEFAULTS.datum
  const von = params.get("von") ?? DEFAULTS.von
  const bis = params.get("bis") ?? DEFAULTS.bis
  const kapazitaet = params.get("kapazitaet") ?? DEFAULTS.kapazitaet

  const zeitraumUngueltig = von >= bis

  const [standorte, setStandorte] = useState<Standort[]>([])
  const [raeume, setRaeume] = useState<Konferenzraum[]>([])
  const [status, setStatus] = useState<"laden" | "fehler" | "fertig">("laden")

  // Standorte einmalig laden (Dropdown + Namensauflösung).
  useEffect(() => {
    let aktiv = true
    getStandorte()
      .then((s) => aktiv && setStandorte(s))
      .catch(() => {})
    return () => {
      aktiv = false
    }
  }, [])

  // Verfügbare Räume bei jeder Änderung der Suchkriterien nachladen.
  useEffect(() => {
    if (zeitraumUngueltig) {
      setRaeume([])
      setStatus("fertig")
      return
    }
    let aktiv = true
    setStatus("laden")
    getVerfuegbareRaeume(standortId, datum, von, bis)
      .then((r) => aktiv && (setRaeume(r), setStatus("fertig")))
      .catch(() => aktiv && setStatus("fehler"))
    return () => {
      aktiv = false
    }
  }, [standortId, datum, von, bis, zeitraumUngueltig])

  function update(
    next: Partial<{
      standort: string
      datum: string
      von: string
      bis: string
      kapazitaet: string
    }>,
  ) {
    const merged = { standort: standortId, datum, von, bis, kapazitaet, ...next }
    setParams(merged, { replace: true })
  }

  const standort = standorte.find((s) => s.id === standortId)
  const gefundeneRaeume = raeume.filter((r) => passtKapazitaet(r.kapazitaet, kapazitaet))

  const standorteDe = standorte.filter((s) => s.land === "DE")
  const standorteCh = standorte.filter((s) => s.land === "CH")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Räume finden</h1>
        <p className="mt-1 text-muted-foreground">
          Standort, Datum und Zeitraum wählen, um verfügbare Konferenzräume zu sehen.
        </p>
      </div>

      {/* Suchleiste */}
      <Card>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Standort */}
          <div className="space-y-1.5">
            <Label>Standort</Label>
            <Select value={standortId} onValueChange={(v) => v && update({ standort: v })}>
              <SelectTrigger className="w-full">
                <SelectValue>
                  {() => standort?.name ?? "Standort wählen"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Deutschland</SelectLabel>
                  {standorteDe.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
                <SelectGroup>
                  <SelectLabel>Schweiz</SelectLabel>
                  {standorteCh.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Datum */}
          <div className="space-y-1.5">
            <Label>Datum</Label>
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="outline" className="w-full justify-start font-normal" />
                }
              >
                <CalendarIcon className="size-4" />
                {formatDatumKurz(datum)}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={parseISO(datum)}
                  onSelect={(d) => d && update({ datum: toIsoDatum(d) })}
                  locale={deLocale}
                  weekStartsOn={1}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Von */}
          <div className="space-y-1.5">
            <Label>Von</Label>
            <Select value={von} onValueChange={(v) => v && update({ von: v })}>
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

          {/* Bis */}
          <div className="space-y-1.5">
            <Label>Bis</Label>
            <Select value={bis} onValueChange={(v) => v && update({ bis: v })}>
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

          {/* Kapazität */}
          <div className="space-y-1.5">
            <Label>Kapazität</Label>
            <Select
              value={kapazitaet}
              onValueChange={(v) => v && update({ kapazitaet: v })}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {() =>
                    kapazitaetsFilter.find((k) => k.value === kapazitaet)?.label ??
                    "Alle Größen"
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {kapazitaetsFilter.map((k) => (
                  <SelectItem key={k.value} value={k.value}>
                    {k.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Ergebnisse */}
      {zeitraumUngueltig ? (
        <p className="text-sm text-destructive">
          Die Endzeit muss nach der Startzeit liegen.
        </p>
      ) : status === "fehler" ? (
        <p className="text-sm text-destructive">
          Räume konnten nicht geladen werden. Läuft der Booking Service?
        </p>
      ) : status === "laden" ? (
        <p className="text-sm text-muted-foreground">Verfügbare Räume werden gesucht …</p>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{gefundeneRaeume.length}</span>{" "}
            {gefundeneRaeume.length === 1 ? "verfügbarer Raum" : "verfügbare Räume"} in{" "}
            {standort?.name} · {formatDatumLang(datum)} · {von}–{bis} Uhr
          </p>

          {gefundeneRaeume.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
              <SearchX className="size-8 text-muted-foreground" />
              <p className="font-medium">Keine verfügbaren Räume</p>
              <p className="text-sm text-muted-foreground">
                In diesem Zeitraum ist am Standort {standort?.name} kein Raum frei.
                Wähle ein anderes Datum oder Zeitfenster.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gefundeneRaeume.map((raum) => (
                <Card key={raum.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{raum.name}</CardTitle>
                      <VerfuegbarBadge verfuegbar />
                    </div>
                    <Kapazitaet anzahl={raum.kapazitaet} />
                  </CardHeader>
                  <CardContent className="flex-1">
                    <AusstattungBadges ausstattung={raum.ausstattung} />
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      onClick={() =>
                        navigate(
                          `/raeume/${raum.id}?datum=${datum}&von=${von}&bis=${bis}`,
                        )
                      }
                    >
                      Buchen
                      <ArrowRight className="size-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
