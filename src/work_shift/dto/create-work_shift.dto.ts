import { IsString, IsInt, IsOptional, Matches } from 'class-validator';

export class CreateWorkShiftDto {
  @IsString()
  name: string;

  @IsString()
  workday: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, {
    message: 'time_start must be a valid time HH:mm or HH:mm:ss',
  })
  time_start: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, {
    message: 'working_time must be a valid time HH:mm or HH:mm:ss',
  })
  working_time: string;

  @IsOptional()
  @IsInt()
  operative_personal: number | null;

  @IsOptional()
  @IsInt()
  in_operative_personal: number | null;
}
