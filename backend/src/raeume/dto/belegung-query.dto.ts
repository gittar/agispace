import { ApiProperty } from '@nestjs/swagger';
import { Matches } from 'class-validator';

/** Query-Parameter für die belegten Zeitfenster eines Raums (CLVN-011). */
export class BelegungQueryDto {
  @ApiProperty({ example: '2026-07-17', description: 'ISO-Datum YYYY-MM-DD' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'datum muss das Format YYYY-MM-DD haben' })
  datum!: string;
}
