import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { DisturbedPhenomsService } from '../services/disturbed_phenoms.service';
import { CreateDisturbedPhenomDto } from '../dto/create-disturbed_phenom.dto';
import { UpdateDisturbedPhenomDto } from '../dto/update-disturbed_phenom.dto';

@UseGuards(JwtAuthGuard)
@Controller('disturbed-phenoms')
export class DisturbedPhenomsController {
  constructor(private readonly disturbedPhenomsService: DisturbedPhenomsService) {}

  @Post()
  create(@Body() createDisturbedPhenomDto: CreateDisturbedPhenomDto) {
    return this.disturbedPhenomsService.create(createDisturbedPhenomDto);
  }

  @Get()
  findAll() {
    return this.disturbedPhenomsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.disturbedPhenomsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDisturbedPhenomDto: UpdateDisturbedPhenomDto) {
    return this.disturbedPhenomsService.update(+id, updateDisturbedPhenomDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.disturbedPhenomsService.remove(+id);
  }
}
