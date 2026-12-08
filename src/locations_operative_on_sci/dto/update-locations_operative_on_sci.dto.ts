import { PartialType } from '@nestjs/swagger';
import { CreateLocationsOperativeOnSciDto } from './create-locations_operative_on_sci.dto';

export class UpdateLocationsOperativeOnSciDto extends PartialType(CreateLocationsOperativeOnSciDto) {}
