import {
  IsString,
  IsInt,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ServicePersonCreateDto } from './create-tripulation-on-service.dto';

export class CreateFolioDto {
  @IsInt()
  @IsNotEmpty()
  user_id: number;

  @IsInt()
  @IsNotEmpty()
  vehicle_id: number;

  @IsInt()
  @IsNotEmpty()
  kilometers: number;

  @IsString()
  status: string;

  @IsDateString()
  date_to_open: string;

  @IsDateString()
  time_to_open: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ServicePersonCreateDto)
  personal_on_a_service: ServicePersonCreateDto[];
}
