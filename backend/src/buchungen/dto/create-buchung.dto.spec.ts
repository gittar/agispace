import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CateringStufe } from '@prisma/client';
import { CreateBuchungDto } from './create-buchung.dto';

/**
 * Unit-Tests für die Format-/Enum-Validierung der Buchungs-DTO,
 * mit Fokus auf das optionale Catering-Feld (CLVN-028).
 */
describe('CreateBuchungDto – Catering (CLVN-028)', () => {
  const basis = {
    raumId: 'koeln-rheinblick',
    datum: '2026-07-17',
    vonZeit: '09:00',
    bisZeit: '10:00',
    titel: 'Team-Sync',
    gebuchtVon: 'Alex Berger',
  };

  async function fehler(payload: Record<string, unknown>) {
    return validate(plainToInstance(CreateBuchungDto, payload));
  }

  it('akzeptiert eine Buchung ohne Catering (optional)', async () => {
    expect(await fehler(basis)).toHaveLength(0);
  });

  it.each([
    CateringStufe.GETRAENKE,
    CateringStufe.SNACKS,
    CateringStufe.VERPFLEGUNG,
  ])('akzeptiert die gültige Catering-Stufe %s', async (stufe) => {
    expect(await fehler({ ...basis, catering: stufe })).toHaveLength(0);
  });

  it('lehnt eine unbekannte Catering-Stufe ab', async () => {
    const errors = await fehler({ ...basis, catering: 'PIZZA' });
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('catering');
  });
});
