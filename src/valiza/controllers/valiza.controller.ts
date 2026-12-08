import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { ValizaService } from '../services/valiza.service';
import { CreateValizaDto } from '../dto/create-valiza.dto';

@UseGuards(JwtAuthGuard)
@Controller('valiza')
export class ValizaController {
  constructor(private readonly valizaService: ValizaService) {}

  @Post()
  create(@Body() createValizaDto: CreateValizaDto) {
    return this.valizaService.create(createValizaDto);
  }

  @Get()
  findAll() {
    return this.valizaService.findAll();
  }

  @Get('actives')
  findAllActives() {
    return this.valizaService.findAllActives();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.valizaService.findOne(+id);
  }

  @Patch('status/:id')
  toggleStatus(@Param('id') id: string) {
    return this.valizaService.toggleStatus(+id);
  }

  @Patch('localitation/:id/:localitation')
  updateLocalitation(@Param('id') id: string, @Param('localitation') localitation: string) {
    return this.valizaService.updateLocalitation(+id, localitation);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.valizaService.remove(+id);
  }
}
