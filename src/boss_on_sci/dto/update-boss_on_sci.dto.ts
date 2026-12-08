import { PartialType } from '@nestjs/swagger';
import { CreateBossOnSciDto } from './create-boss_on_sci.dto';

export class UpdateBossOnSciDto extends PartialType(CreateBossOnSciDto) {}
