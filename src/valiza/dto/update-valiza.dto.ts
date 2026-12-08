import { PartialType } from '@nestjs/swagger';
import { CreateValizaDto } from './create-valiza.dto';

export class UpdateValizaDto extends PartialType(CreateValizaDto) {}
