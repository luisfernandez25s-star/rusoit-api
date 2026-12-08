import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { PositionPersonOnSciService } from '../services/position_person_on_sci.service';
import { CreatePositionPersonOnSciDto } from '../dto/create-position_person_on_sci.dto';
import { UpdatePositionPersonOnSciDto } from '../dto/update-position_person_on_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('position-person-on-sci')
export class PositionPersonOnSciController {
  constructor(private readonly positionPersonOnSciService: PositionPersonOnSciService) {}

  @Post()
  create(@Body() createPositionPersonOnSciDto: CreatePositionPersonOnSciDto) {
    return this.positionPersonOnSciService.create(createPositionPersonOnSciDto);
  }

  @Get()
  findAll() {
    return this.positionPersonOnSciService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.positionPersonOnSciService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePositionPersonOnSciDto: UpdatePositionPersonOnSciDto) {
    return this.positionPersonOnSciService.update(+id, updatePositionPersonOnSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.positionPersonOnSciService.remove(+id);
  }
}
