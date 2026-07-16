import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BuchungenService } from './buchungen.service';
import { CreateBuchungDto } from './dto/create-buchung.dto';
import { UpdateBuchungDto } from './dto/update-buchung.dto';

@ApiTags('buchungen')
@Controller('buchungen')
export class BuchungenController {
  constructor(private readonly buchungen: BuchungenService) {}

  @Post()
  @ApiOperation({ summary: 'Raumbuchung anlegen (mit Doppelbuchungsschutz)' })
  @ApiResponse({ status: 201, description: 'Buchung angelegt' })
  @ApiResponse({ status: 409, description: 'Raum im Zeitraum bereits belegt' })
  create(@Body() dto: CreateBuchungDto) {
    return this.buchungen.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Buchungen auflisten, optional nach Person gefiltert' })
  @ApiQuery({ name: 'gebuchtVon', required: false, example: 'Alex Berger' })
  findAll(@Query('gebuchtVon') gebuchtVon?: string) {
    return this.buchungen.findAll(gebuchtVon);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buchungsdetails abrufen' })
  findOne(@Param('id') id: string) {
    return this.buchungen.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Buchung ändern' })
  update(@Param('id') id: string, @Body() dto: UpdateBuchungDto) {
    return this.buchungen.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Buchung stornieren' })
  remove(@Param('id') id: string) {
    return this.buchungen.remove(id);
  }
}
