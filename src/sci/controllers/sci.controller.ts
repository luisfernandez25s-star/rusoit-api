import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { SciService } from '../services/sci.service';
import { CreateSciDto } from '../dto/create-sci.dto';
import { UpdateSciDto } from '../dto/update-sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('sci')
export class SciController {
  constructor(private readonly sciService: SciService) {}

  @Post()
  create(@Body() createSciDto: CreateSciDto) {
    return this.sciService.create(createSciDto);
  }

  @Get()
  findAll() {
    return this.sciService.findAll();
  }

  @Get('active')
  findAllActive() {
    return this.sciService.findAllActive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sciService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSciDto: UpdateSciDto) {
    return this.sciService.update(+id, updateSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sciService.remove(+id);
  }
}
