import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { FolioService } from '../services/folio.service';
import { CreateFolioDto } from '../dto/create-folio.dto';
import { SearchWithFiltersFolioDto } from '../dto/serch-with-filters-folio.dto';
import { SearchGroupByDateFolioDto } from '../dto/serch-group-byDate-foli.dto';
import { UpdtaeReferenceServiceDto } from '../dto/update-service-active.dto';
import { UpdtaeClosingServiceDto } from '../dto/close-service-active.dto';
import { SummaryCloseServiceDto } from '../dto/update-summary-active.dto';

@UseGuards(JwtAuthGuard)
@Controller('folio')
export class FolioController {
  constructor(private readonly folioService: FolioService) {}

  @Post()
  create(@Body() createFolioDto: CreateFolioDto) {
    return this.folioService.create(createFolioDto);
  }

  @Post('cologne-group-by-date/:cologne')
  countByCologne(
    @Param('cologne') id_cologne: number,
    @Body()
    filtersByDate: SearchGroupByDateFolioDto,
  ) {
    return this.folioService.countByCologne(filtersByDate, +id_cologne);
  }

  @Post('cologne-group-by-date-status/:status')
  countByEachCologne(
    @Param('status') status: string,
    @Body()
    filtersByDate: SearchGroupByDateFolioDto,
  ) {
    return this.folioService.countByEachCologne(filtersByDate, status);
  }

  @Post('status-on-cologne-group-by-date/:cologne')
  countByStatusOnCologne(
    @Param('cologne') id_cologne: number,
    @Body()
    filtersByDate: SearchGroupByDateFolioDto,
  ) {
    return this.folioService.countByStatusOnCologne(filtersByDate, +id_cologne);
  }

  @Post('status-group-by-date')
  countByStatus(
    @Body()
    filtersByDate: SearchGroupByDateFolioDto,
  ) {
    return this.folioService.countByStatus(filtersByDate);
  }

  @Post('group-by-date')
  countByTypeService(
    @Body()
    filtersByDate: SearchGroupByDateFolioDto,
  ) {
    return this.folioService.countByTypeService(filtersByDate);
  }

  @Get()
  findAll() {
    return this.folioService.findAll();
  }

  @Get('with-filters')
  findWithFilters(
    @Body()
    filters: SearchWithFiltersFolioDto,
  ) {
    return this.folioService.findWithFilters(filters);
  }

  @Get('filtered-by-date-and-unid/:id')
  findOneAtiveServiceByUnid(@Param('id') vehicle_id: number) {
    return this.folioService.findOneAtiveServiceByUnid(vehicle_id);
  }

  @Get('all-colognes')
  getAllColognes() {
    return this.folioService.getAllColognes();
  }

  // IMPORTANTE: debe ir ANTES de @Get(':id'), si no 'last' se interpreta como un id
  @Get('last')
  findLast() {
    return this.folioService.findLast();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.folioService.findOne(+id);
  }

  @Patch('closing-service/:id')
  updateClosingService(
    @Param('id') id: string,
    @Body() updtaeClosingServiceDto: UpdtaeClosingServiceDto,
  ) {
    return this.folioService.updateClosingService(+id, updtaeClosingServiceDto);
  }

  @Patch('references-service/:id')
  updateReferencesService(
    @Param('id') id: string,
    @Body() updtaeReferenceServiceDto: UpdtaeReferenceServiceDto,
  ) {
    return this.folioService.updateReferencesService(
      +id,
      updtaeReferenceServiceDto,
    );
  }

  @Patch('added-summary-service/:id')
  addedSummaryService(
    @Param('id') id: string,
    @Body() summaryCloseServiceDto: SummaryCloseServiceDto,
  ) {
    return this.folioService.addedSummaryService(+id, summaryCloseServiceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.folioService.remove(+id);
  }
}
