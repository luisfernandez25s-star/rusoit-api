import { PartialType } from '@nestjs/swagger';
import { CreateDisturbedPhenomDto } from './create-disturbed_phenom.dto';

export class UpdateDisturbedPhenomDto extends PartialType(CreateDisturbedPhenomDto) {}
