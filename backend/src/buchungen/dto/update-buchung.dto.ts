import { PartialType } from '@nestjs/swagger';
import { CreateBuchungDto } from './create-buchung.dto';

/** Ändern einer bestehenden Buchung (CLVN-027). Alle Felder optional. */
export class UpdateBuchungDto extends PartialType(CreateBuchungDto) {}
