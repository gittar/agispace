import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

/** Query-Parameter für die Verfügbarkeitssuche (CLVN-003, CLVN-010). */
export class VerfuegbarkeitQueryDto {
  @ApiProperty({ example: 'koeln', description: 'ID des Standorts' })
  @IsString()
  @IsNotEmpty()
  standortId!: string;

  @ApiProperty({ example: '2026-07-17', description: 'ISO-Datum YYYY-MM-DD' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'datum muss das Format YYYY-MM-DD haben' })
  datum!: string;

  @ApiProperty({ example: '09:00', description: 'Startzeit HH:MM' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'vonZeit muss das Format HH:MM haben' })
  vonZeit!: string;

  @ApiProperty({ example: '10:00', description: 'Endzeit HH:MM' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'bisZeit muss das Format HH:MM haben' })
  bisZeit!: string;
}
