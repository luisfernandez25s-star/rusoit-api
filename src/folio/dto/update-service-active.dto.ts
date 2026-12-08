import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class UpdtaeReferenceServiceDto {
  @IsInt()
  @IsNotEmpty()
  id_type_service: number;

  @IsString()
  folio: string;

  @IsInt()
  id_cologne: number;

  @IsString()
  stret: string;

  @IsString()
  crossing: string;

  @IsString()
  reporter: string;

  @IsString()
  phone_reporter: string;
}
