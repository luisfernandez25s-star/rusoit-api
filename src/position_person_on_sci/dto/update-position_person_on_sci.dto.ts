import { PartialType } from '@nestjs/swagger';
import { CreatePositionPersonOnSciDto } from './create-position_person_on_sci.dto';

export class UpdatePositionPersonOnSciDto extends PartialType(CreatePositionPersonOnSciDto) {}
