import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBuchungDto } from './dto/create-buchung.dto';
import { UpdateBuchungDto } from './dto/update-buchung.dto';
import { toZeitpunkt, zeitInMinuten } from '../common/zeit';

@Injectable()
export class BuchungenService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Legt eine Buchung an und verhindert Doppelbuchungen (QS-2).
   *
   * Der eigentliche Schutz liegt im DB-Exclusion-Constraint
   * `raumbuchung_kein_overlap` — er greift auch bei zwei gleichzeitigen
   * Anfragen innerhalb derselben Sekunde. Die vorgelagerte Prüfung dient
   * nur einer schnellen, verständlichen Fehlermeldung.
   */
  async create(dto: CreateBuchungDto) {
    const { startsAt, endsAt } = this.zeitfenster(
      dto.datum,
      dto.vonZeit,
      dto.bisZeit,
    );
    await this.pruefeRaumExistiert(dto.raumId);
    await this.pruefeKeineUeberschneidung(dto.raumId, startsAt, endsAt);

    try {
      return await this.prisma.raumbuchung.create({
        data: {
          raumId: dto.raumId,
          datum: dto.datum,
          vonZeit: dto.vonZeit,
          bisZeit: dto.bisZeit,
          titel: dto.titel,
          gebuchtVon: dto.gebuchtVon,
          notiz: dto.notiz ?? null,
          catering: dto.catering ?? null,
          startsAt,
          endsAt,
        },
      });
    } catch (error) {
      throw this.uebersetzeFehler(error);
    }
  }

  /** Buchungen auflisten, optional gefiltert nach Person (CLVN-022). */
  findAll(gebuchtVon?: string) {
    return this.prisma.raumbuchung.findMany({
      where: gebuchtVon ? { gebuchtVon } : undefined,
      orderBy: [{ datum: 'asc' }, { vonZeit: 'asc' }],
    });
  }

  /** Buchungsdetails inkl. Raum und Standort (CLVN-024). */
  async findOne(id: string) {
    const buchung = await this.prisma.raumbuchung.findUnique({
      where: { id },
      include: { raum: { include: { standort: true } } },
    });
    if (!buchung) {
      throw new NotFoundException(`Buchung '${id}' nicht gefunden`);
    }
    return buchung;
  }

  /** Buchung ändern (CLVN-027). */
  async update(id: string, dto: UpdateBuchungDto) {
    const bestehend = await this.findOne(id);

    const datum = dto.datum ?? bestehend.datum;
    const vonZeit = dto.vonZeit ?? bestehend.vonZeit;
    const bisZeit = dto.bisZeit ?? bestehend.bisZeit;
    const raumId = dto.raumId ?? bestehend.raumId;

    const { startsAt, endsAt } = this.zeitfenster(datum, vonZeit, bisZeit);
    if (dto.raumId) {
      await this.pruefeRaumExistiert(raumId);
    }
    await this.pruefeKeineUeberschneidung(raumId, startsAt, endsAt, id);

    try {
      return await this.prisma.raumbuchung.update({
        where: { id },
        data: {
          raumId,
          datum,
          vonZeit,
          bisZeit,
          titel: dto.titel ?? bestehend.titel,
          gebuchtVon: dto.gebuchtVon ?? bestehend.gebuchtVon,
          notiz: dto.notiz === undefined ? bestehend.notiz : dto.notiz,
          catering:
            dto.catering === undefined ? bestehend.catering : dto.catering,
          startsAt,
          endsAt,
        },
      });
    } catch (error) {
      throw this.uebersetzeFehler(error);
    }
  }

  /** Buchung stornieren (CLVN-026). */
  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.raumbuchung.delete({ where: { id } });
    return { id, storniert: true };
  }

  // --- intern ---------------------------------------------------------------

  private zeitfenster(datum: string, vonZeit: string, bisZeit: string) {
    if (zeitInMinuten(vonZeit) >= zeitInMinuten(bisZeit)) {
      throw new BadRequestException('vonZeit muss vor bisZeit liegen');
    }
    return {
      startsAt: toZeitpunkt(datum, vonZeit),
      endsAt: toZeitpunkt(datum, bisZeit),
    };
  }

  private async pruefeRaumExistiert(raumId: string) {
    const raum = await this.prisma.konferenzraum.findUnique({
      where: { id: raumId },
    });
    if (!raum) {
      throw new NotFoundException(`Konferenzraum '${raumId}' nicht gefunden`);
    }
  }

  private async pruefeKeineUeberschneidung(
    raumId: string,
    startsAt: Date,
    endsAt: Date,
    ausgenommeneBuchungId?: string,
  ) {
    const konflikt = await this.prisma.raumbuchung.findFirst({
      where: {
        raumId,
        id: ausgenommeneBuchungId ? { not: ausgenommeneBuchungId } : undefined,
        startsAt: { lt: endsAt },
        endsAt: { gt: startsAt },
      },
    });
    if (konflikt) {
      throw new ConflictException(
        'Der Raum ist in diesem Zeitraum bereits belegt. Bitte wähle ein anderes Zeitfenster.',
      );
    }
  }

  /**
   * Übersetzt DB-Fehler in HTTP-Antworten. Ein verletzter Exclusion-Constraint
   * (SQLSTATE 23P01) bedeutet eine konkurrierende Doppelbuchung → 409.
   */
  private uebersetzeFehler(error: unknown): Error {
    const nachricht =
      error instanceof Prisma.PrismaClientKnownRequestError ||
      error instanceof Prisma.PrismaClientUnknownRequestError
        ? error.message
        : '';
    if (
      nachricht.includes('23P01') ||
      nachricht.includes('raumbuchung_kein_overlap')
    ) {
      return new ConflictException(
        'Der Raum ist in diesem Zeitraum bereits belegt. Bitte wähle ein anderes Zeitfenster.',
      );
    }
    return error instanceof Error ? error : new Error('Unbekannter Fehler');
  }
}
