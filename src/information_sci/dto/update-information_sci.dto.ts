import { PartialType } from '@nestjs/swagger';
import { CreateInformationSciDto } from './create-information_sci.dto';

export class UpdateInformationSciDto extends PartialType(CreateInformationSciDto) {}
