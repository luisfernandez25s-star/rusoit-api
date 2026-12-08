import { PartialType } from '@nestjs/swagger';
import { CreateUsersOnSciDto } from './create-users_on_sci.dto';

export class UpdateUsersOnSciDto extends PartialType(CreateUsersOnSciDto) {}
