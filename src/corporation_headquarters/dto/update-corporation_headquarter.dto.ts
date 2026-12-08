import { PartialType } from '@nestjs/swagger';
import { CreateCorporationHeadquarterDto } from './create-corporation_headquarter.dto';

export class UpdateCorporationHeadquarterDto extends PartialType(CreateCorporationHeadquarterDto) {}
