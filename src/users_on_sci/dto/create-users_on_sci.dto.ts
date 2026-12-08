import { IsInt, IsOptional } from 'class-validator';

export class CreateUsersOnSciDto {
  @IsInt()
  id_user: number;

  @IsInt()
  id_sci: number;

  @IsInt()
  id_position: number;

  @IsInt()
  id_installation_or_brigade_assignament: number;

  @IsOptional()
  @IsInt()
  id_user_boss?: number | null;
}
