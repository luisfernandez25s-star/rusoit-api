import { IsString } from 'class-validator';

export class SummaryCloseServiceDto {
  @IsString()
  summary: string;
}
