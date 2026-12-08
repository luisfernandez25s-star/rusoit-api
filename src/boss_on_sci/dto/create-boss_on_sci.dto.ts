import { IsInt } from 'class-validator';
export class CreateBossOnSciDto {
  @IsInt()
  id_user: number;

  @IsInt()
  id_sci: number;

  @IsInt()
  id_position: number;

  @IsInt()
  id_installation_or_brigade_assignament: number;

  @IsInt()
  id_user_boss: number;
}
