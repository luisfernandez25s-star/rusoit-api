import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { BossOnSciService } from '../services/boss_on_sci.service';
import { CreateBossOnSciDto } from '../dto/create-boss_on_sci.dto';
import { UpdateBossOnSciDto } from '../dto/update-boss_on_sci.dto';

@UseGuards(JwtAuthGuard)
@Controller('boss-on-sci')
export class BossOnSciController {
  constructor(private readonly bossOnSciService: BossOnSciService) {}

  @Post()
  create(@Body() createBossOnSciDto: CreateBossOnSciDto) {
    return this.bossOnSciService.create(createBossOnSciDto);
  }

  @Get()
  findAll() {
    return this.bossOnSciService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bossOnSciService.findOne(+id);
  }

  @Get('one-user/every-boss/:id_user_on_sci')
  findOneUserWithEveryBoss(@Param('id_user_on_sci') id_user_on_sci: string) {
    return this.bossOnSciService.findOneUserWithEveryBoss(+id_user_on_sci);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBossOnSciDto: UpdateBossOnSciDto) {
    return this.bossOnSciService.update(+id, updateBossOnSciDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bossOnSciService.remove(+id);
  }
}
