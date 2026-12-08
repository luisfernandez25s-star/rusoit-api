import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { CorporationHeadquartersService } from '../services/corporation_headquarters.service';
import { CreateCorporationHeadquarterDto } from '../dto/create-corporation_headquarter.dto';
import { UpdateCorporationHeadquarterDto } from '../dto/update-corporation_headquarter.dto';

@UseGuards(JwtAuthGuard)
@Controller('corporation-headquarters')
export class CorporationHeadquartersController {
  constructor(
    private readonly corporationHeadquartersService: CorporationHeadquartersService,
  ) {}

  @Post()
  create(@Body() createCorporationHeadquarterDto: CreateCorporationHeadquarterDto) {
    return this.corporationHeadquartersService.create(createCorporationHeadquarterDto);
  }

  @Get()
  findAll() {
    return this.corporationHeadquartersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.corporationHeadquartersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCorporationHeadquarterDto: UpdateCorporationHeadquarterDto) {
    return this.corporationHeadquartersService.update(+id, updateCorporationHeadquarterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.corporationHeadquartersService.remove(+id);
  }
}
