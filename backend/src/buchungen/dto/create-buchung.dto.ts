import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CateringStufe } from '@prisma/client';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

/** Anlegen einer neuen Raumbuchung (CLVN-016 bis CLVN-019). */
export class CreateBuchungDto {
  @ApiProperty({
    example: 'koeln-rheinblick',
    description: 'ID des Konferenzraums',
  })
  @IsString()
  @IsNotEmpty()
  raumId!: string;

  @ApiProperty({ example: '2026-07-17', description: 'ISO-Datum YYYY-MM-DD' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'datum muss das Format YYYY-MM-DD haben',
  })
  datum!: string;

  @ApiProperty({ example: '09:00', description: 'Startzeit HH:MM' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'vonZeit muss das Format HH:MM haben',
  })
  vonZeit!: string;

  @ApiProperty({ example: '10:00', description: 'Endzeit HH:MM' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'bisZeit muss das Format HH:MM haben',
  })
  bisZeit!: string;

  @ApiProperty({ example: 'Team-Sync Beratung', description: 'Meetingtitel' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titel!: string;

  @ApiProperty({ example: 'Alex Berger', description: 'Name des Buchenden' })
  @IsString()
  @IsNotEmpty()
  gebuchtVon!: string;

  @ApiPropertyOptional({
    example: 'Bitte Beamer vorbereiten',
    description: 'Buchungsnotiz',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notiz?: string;

  @ApiPropertyOptional({
    enum: CateringStufe,
    example: CateringStufe.GETRAENKE,
    description:
      'Optionale Catering-Stufe (CLVN-028). Genau eine Stufe oder keine: ' +
      'GETRAENKE (kalte/warme Getränke), SNACKS (zusätzlich Kekse und Obstschälchen), ' +
      'VERPFLEGUNG (zusätzlich diverse Kuchen und Wraps).',
  })
  @IsOptional()
  @IsEnum(CateringStufe)
  catering?: CateringStufe;
}
