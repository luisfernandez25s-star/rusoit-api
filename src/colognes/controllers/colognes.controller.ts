import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { ColognesService } from '../services/colognes.service';
import { CreateCologneDto } from '../dto/create-cologne.dto';
import { UpdateCologneDto } from '../dto/update-cologne.dto';

@UseGuards(JwtAuthGuard)
@Controller('colognes')
export class ColognesController {
  constructor(private readonly colognesService: ColognesService) {}

  @Post()
  create(@Body() createCologneDto: CreateCologneDto) {
    return this.colognesService.create(createCologneDto);
  }

  @Get()
  findAll() {
    return this.colognesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.colognesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCologneDto: UpdateCologneDto) {
    return this.colognesService.update(+id, updateCologneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.colognesService.remove(+id);
  }
}
