import { IsString, IsInt } from 'class-validator';

export class CreateLocationsOperativeOnSciDto {
  @IsInt()
  id_sci: number;

  @IsInt()
  id_operative_instalation_or_brigade: number | null;

  @IsString()
  ubication: string | null;

  @IsString()
  note: string | null;
}
