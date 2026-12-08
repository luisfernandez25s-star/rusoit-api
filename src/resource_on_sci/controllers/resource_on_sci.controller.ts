import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { ResourceOnSciService } from '../services/resource_on_sci.service';
import { CreateResourceOnSciDto } from '../dto/create-resource_on_sci.dto';
import { UpdateResourceOnSciDto } from '../dto/update-resource_on_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('resource-on-sci')
export class ResourceOnSciController {
  constructor(private readonly resourceOnSciService: ResourceOnSciService) {}

  @Post()
  create(@Body() createResourceOnSciDto: CreateResourceOnSciDto) {
    return this.resourceOnSciService.create(createResourceOnSciDto);
  }

  @Get()
  findAll() {
    return this.resourceOnSciService.findAll();
  }

  @Get('sci/:id_sci')
  findAllBySci(@Param('id_sci') id_sci: string) {
    return this.resourceOnSciService.findAllBySci(+id_sci);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.resourceOnSciService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateResourceOnSciDto: UpdateResourceOnSciDto) {
    return this.resourceOnSciService.update(+id, updateResourceOnSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.resourceOnSciService.remove(+id);
  }
}
