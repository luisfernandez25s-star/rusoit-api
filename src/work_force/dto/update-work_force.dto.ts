import { PartialType } from '@nestjs/swagger';
import { CreateWorkForceDto } from './create-work_force.dto';

export class UpdateWorkForceDto extends PartialType(CreateWorkForceDto) {}
