import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ServicePersonCreateDto } from './search-tripulation-service.dto';

export class SearchWithFiltersFolioDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  user_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  vehicle_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  kilometers?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  id_type_service?: number;

  @IsOptional()
  @IsString()
  folio?: string;

  @IsOptional()
  @IsString()
  cologne?: string;

  @IsOptional()
  @IsString()
  stret?: string;

  @IsOptional()
  @IsString()
  crossing?: string;

  @IsOptional()
  @IsString()
  reporter?: string;

  @IsOptional()
  @IsString()
  phone_reporter?: string;

  @IsOptional()
  @IsString()
  close_type?: string;

  @IsOptional()
  @IsString()
  general_and_conclusion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  close_kilometers?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  kilometers_traveled?: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  date_from?: string;

  @IsOptional()
  @IsString()
  date_to?: string;

  @IsOptional()
  @Type(() => ServicePersonCreateDto)
  tripulation?: ServicePersonCreateDto[];
}
