import { PartialType } from '@nestjs/swagger';
import { CreateSciDto } from './create-sci.dto';

export class UpdateSciDto extends PartialType(CreateSciDto) {}
