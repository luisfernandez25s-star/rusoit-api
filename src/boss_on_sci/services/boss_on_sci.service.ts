import { Injectable } from '@nestjs/common';
import { CreateBossOnSciDto } from '../dto/create-boss_on_sci.dto';
import { UpdateBossOnSciDto } from '../dto/update-boss_on_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class BossOnSciService {
  constructor(private prisma: PrismaService) {}
  create(createBossOnSciDto: CreateBossOnSciDto) {
    return 'This action adds a new bossOnSci';
  }

  async findAll() {
    try {
      const bosses = await this.prisma.boos_to_user_on_sci.findMany();
      return bosses;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const bosses = await this.prisma.boos_to_user_on_sci.findMany({
        where: {id: id},
      });
      return bosses;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOneUserWithEveryBoss(id_user_on_sci: number) {
    try {
      const bosses = await this.prisma.boos_to_user_on_sci.findMany({
        where: { id_user_on_sci: id_user_on_sci },
      });
      return bosses;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateBossOnSciDto: UpdateBossOnSciDto) {
    return `This action updates a #${id} bossOnSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} bossOnSci`;
  }
}
