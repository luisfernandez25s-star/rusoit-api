import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { UsersOnSciService } from '../services/users_on_sci.service';
import { CreateUsersOnSciDto } from '../dto/create-users_on_sci.dto';
import { UpdateUsersOnSciDto } from '../dto/update-users_on_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('users-on-sci')
export class UsersOnSciController {
  constructor(private readonly usersOnSciService: UsersOnSciService) {}

  @Post()
  create(@Body() createUsersOnSciDto: CreateUsersOnSciDto) {
    return this.usersOnSciService.create(createUsersOnSciDto);
  }

  @Get()
  findAll() {
    return this.usersOnSciService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersOnSciService.findOne(+id);
  }

  @Get('sci-users/:id_sci')
  findAllUsersByOneSCI(@Param('id_sci') id_sci: string) {
    return this.usersOnSciService.findAllUsersByOneSCI(+id_sci);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsersOnSciDto: UpdateUsersOnSciDto) {
    return this.usersOnSciService.update(+id, updateUsersOnSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersOnSciService.remove(+id);
  }
}
