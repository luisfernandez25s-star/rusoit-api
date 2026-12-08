import { IsInt, IsString } from 'class-validator';

export class CreateInformationSciDto {
  @IsInt()
  id_sci: number;

  @IsString()
  type_note: string;

  @IsString()
  data_text: string;

  @IsString()
  priority: string;

  @IsString()
  time_added: string;

  @IsString()
  date_added: string;
}
