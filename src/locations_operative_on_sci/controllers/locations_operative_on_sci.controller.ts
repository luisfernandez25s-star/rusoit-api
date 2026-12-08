import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { LocationsOperativeOnSciService } from '../services/locations_operative_on_sci.service';
import { CreateLocationsOperativeOnSciDto } from '../dto/create-locations_operative_on_sci.dto';
import { UpdateLocationsOperativeOnSciDto } from '../dto/update-locations_operative_on_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('locations-operative-on-sci')
export class LocationsOperativeOnSciController {
  constructor(
    private readonly locationsOperativeOnSciService: LocationsOperativeOnSciService,
  ) {}

  @Post()
  create(
    @Body() createLocationsOperativeOnSciDto: CreateLocationsOperativeOnSciDto,
  ) {
    return this.locationsOperativeOnSciService.create(
      createLocationsOperativeOnSciDto,
    );
  }

  @Get()
  findAll() {
    return this.locationsOperativeOnSciService.findAll();
  }

  @Get('installation/:id_sci')
  findAllInstallationBySCI(@Param('id_sci') id_sci: string) {
    return this.locationsOperativeOnSciService.findAllInstallationBySCI(
      +id_sci,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.locationsOperativeOnSciService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLocationsOperativeOnSciDto: UpdateLocationsOperativeOnSciDto,
  ) {
    return this.locationsOperativeOnSciService.update(
      +id,
      updateLocationsOperativeOnSciDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.locationsOperativeOnSciService.remove(+id);
  }
}
