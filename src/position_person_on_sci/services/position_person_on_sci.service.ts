import { Injectable } from '@nestjs/common';
import { CreatePositionPersonOnSciDto } from '../dto/create-position_person_on_sci.dto';
import { UpdatePositionPersonOnSciDto } from '../dto/update-position_person_on_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PositionPersonOnSciService {
  constructor(private prisma: PrismaService) {}
  create(createPositionPersonOnSciDto: CreatePositionPersonOnSciDto) {
    return 'This action adds a new positionPersonOnSci';
  }

  async findAll() {
    try {
      const typeTools = await this.prisma.position_from_sci.findMany();
      if (typeTools.length === 0) {
        return 'No vehicle registrations found';
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.position_from_sci.findMany({
        where: {
          id: id,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  update(id: number, updatePositionPersonOnSciDto: UpdatePositionPersonOnSciDto) {
    return `This action updates a #${id} positionPersonOnSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} positionPersonOnSci`;
  }
}
