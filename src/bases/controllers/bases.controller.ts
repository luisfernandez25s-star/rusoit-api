import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { BasesService } from '../services/bases.service';
import { CreateBaseDto } from '../dto/create-base.dto';
import { UpdateBaseDto } from '../dto/update-base.dto';

@UseGuards(JwtAuthGuard)
@Controller('bases')
export class BasesController {
  constructor(private readonly basesService: BasesService) {}

  @Post()
  create(@Body() createBaseDto: CreateBaseDto) {
    return this.basesService.create(createBaseDto);
  }

  @Get()
  findAll() {
    return this.basesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.basesService.findOne(+id);
  }

  @Get('name/:name')
  findOneByName(@Param('name') name: string) {
    return this.basesService.findOneByName(name);
  }

  @Patch(':id')
  update(@Param('id') id: string /*@Body() updateBaseDto: UpdateBaseDto*/) {
    return this.basesService.update(+id /*updateBaseDto*/);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.basesService.remove(+id);
  }
}
