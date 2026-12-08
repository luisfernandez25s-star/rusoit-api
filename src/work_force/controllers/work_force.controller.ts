import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { WorkForceService } from '../services/work_force.service';
import { CreateWorkForceDto } from '../dto/create-work_force.dto';
import { UpdateWorkForceDto } from '../dto/update-work_force.dto';

@UseGuards(JwtAuthGuard)
@Controller('work-force')
export class WorkForceController {
  constructor(private readonly workForceService: WorkForceService) {}

  @Post()
  create(@Body() createWorkForceDto: CreateWorkForceDto) {
    return this.workForceService.create(createWorkForceDto);
  }

  @Get()
  findAll() {
    return this.workForceService.findAll();
  }

  @Get('by-date-and-unit/:date/:idUnit')
  findOneForUnit(@Param('date') date: string, @Param('idUnit') idUnit: string) {
    return this.workForceService.findOneForUnit(date, +idUnit);
  }

  @Get('by-date-and-workshift/:date/:idWordShift')
  findOne(
    @Param('date') date: string,
    @Param('idWordShift') idWordShift: string,
  ) {
    return this.workForceService.findOne(date, +idWordShift);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWorkForceDto: UpdateWorkForceDto) {
    return this.workForceService.update(+id, updateWorkForceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workForceService.remove(+id);
  }
}
