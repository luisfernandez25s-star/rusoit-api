import { PartialType } from '@nestjs/swagger';
import { CreateResourceOnSciDto } from './create-resource_on_sci.dto';

export class UpdateResourceOnSciDto extends PartialType(CreateResourceOnSciDto) {}
