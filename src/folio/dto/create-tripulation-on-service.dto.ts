import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class ServicePersonCreateDto {
  @IsInt()
  @IsNotEmpty()
  id_user: number;

  @IsString()
  position_on_service?: string;
}
