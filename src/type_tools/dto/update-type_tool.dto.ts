import { PartialType } from '@nestjs/swagger';
import { CreateTypeToolDto } from './create-type_tool.dto';

export class UpdateTypeToolDto extends PartialType(CreateTypeToolDto) {}
