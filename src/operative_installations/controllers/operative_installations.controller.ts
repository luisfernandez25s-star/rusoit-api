import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { OperativeInstallationsService } from '../services/operative_installations.service';
import { CreateOperativeInstallationDto } from '../dto/create-operative_installation.dto';
import { UpdateOperativeInstallationDto } from '../dto/update-operative_installation.dto';

@UseGuards(JwtAuthGuard)
@Controller('operative-installations')
export class OperativeInstallationsController {
  constructor(private readonly operativeInstallationsService: OperativeInstallationsService) {}

  @Post()
  create(@Body() createOperativeInstallationDto: CreateOperativeInstallationDto) {
    return this.operativeInstallationsService.create(createOperativeInstallationDto);
  }

  @Get()
  findAll() {
    return this.operativeInstallationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.operativeInstallationsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOperativeInstallationDto: UpdateOperativeInstallationDto) {
    return this.operativeInstallationsService.update(+id, updateOperativeInstallationDto);
  }
}
