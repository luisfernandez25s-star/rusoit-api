import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsOptional, IsDateString } from 'class-validator';
import { WorkForcePersonCreateDto } from './workForcePersonCreate.dto';

export class CreateWorkForceDto {
  @IsInt()
  id_work_shift: number;

  @IsInt()
  id_logistics_hubs: number;

  @IsOptional()
  @IsInt()
  id_vehicle?: number;

  @IsDateString()
  date_work_shift: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  personal_on_work_force?: WorkForcePersonCreateDto[];
}
