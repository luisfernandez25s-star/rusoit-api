import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { InformationSciService } from '../services/information_sci.service';
import { CreateInformationSciDto } from '../dto/create-information_sci.dto';
import { UpdateInformationSciDto } from '../dto/update-information_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('information-sci')
export class InformationSciController {
  constructor(private readonly informationSciService: InformationSciService) {}

  @Post()
  create(@Body() createInformationSciDto: CreateInformationSciDto) {
    return this.informationSciService.create(createInformationSciDto);
  }

  @Get()
  findAll() {
    return this.informationSciService.findAll();
  }

  @Get('id-sci/:id_sci')
  findAllByOneSCI(@Param('id_sci') id_sci: string) {
    return this.informationSciService.findAllByOneSCI(+id_sci);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.informationSciService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInformationSciDto: UpdateInformationSciDto) {
    return this.informationSciService.update(+id, updateInformationSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.informationSciService.remove(+id);
  }
}
