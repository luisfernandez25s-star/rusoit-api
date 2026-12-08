import { PartialType } from '@nestjs/swagger';
import { CreateCologneDto } from './create-cologne.dto';

export class UpdateCologneDto extends PartialType(CreateCologneDto) {}
