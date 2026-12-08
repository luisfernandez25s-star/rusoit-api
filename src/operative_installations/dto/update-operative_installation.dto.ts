import { PartialType } from '@nestjs/swagger';
import { CreateOperativeInstallationDto } from './create-operative_installation.dto';

export class UpdateOperativeInstallationDto extends PartialType(CreateOperativeInstallationDto) {}
