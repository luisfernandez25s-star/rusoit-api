import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { TypeToolsService } from '../services/type_tools.service';
import { CreateTypeToolDto } from '../dto/create-type_tool.dto';
import { UpdateTypeToolDto } from '../dto/update-type_tool.dto';

@UseGuards(JwtAuthGuard)
@Controller('type-tools')
export class TypeToolsController {
  constructor(private readonly typeToolsService: TypeToolsService) {}

  @Post()
  create(@Body() createTypeToolDto: CreateTypeToolDto) {
    return this.typeToolsService.create(createTypeToolDto);
  }

  @Get()
  findAll() {
    return this.typeToolsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.typeToolsService.findOne(+id);
  }

  @Get('by-name/:name')
  findOneByName(@Param('name') name: string) {
    return this.typeToolsService.findOneByName(name);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTypeToolDto: UpdateTypeToolDto) {
    return this.typeToolsService.update(+id, updateTypeToolDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.typeToolsService.remove(+id);
  }
}
