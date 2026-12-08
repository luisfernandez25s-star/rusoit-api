import { IsString, IsInt, IsDateString } from 'class-validator';

export class CreateSciDto {
  @IsString()
  name: string;

  @IsString()
  status: string;

  @IsString()
  ubication: string;

  @IsString()
  description: string | null;

  @IsInt()
  id_disturbing_phenomen: number;

  @IsDateString()
  date_to_start: string;

  @IsDateString()
  time_to_start: string;
}
