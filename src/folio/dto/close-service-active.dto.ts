import { IsString, IsInt, IsDateString } from 'class-validator';

export class UpdtaeClosingServiceDto {
  @IsString()
  close_type: string;

  @IsString()
  general_and_conclusion: string;

  @IsInt()
  close_kilometers: number;

  @IsInt()
  kilometers_traveled: number;

  @IsString()
  status: string;

  @IsDateString()
  date_to_close: string;

  @IsDateString()
  time_to_close: string;
}
