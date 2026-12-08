import { Injectable } from '@nestjs/common';
import { CreateCologneDto } from '../dto/create-cologne.dto';
import { UpdateCologneDto } from '../dto/update-cologne.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ColognesService {
  constructor(private prisma: PrismaService) {}
  create(createCologneDto: CreateCologneDto) {
    return 'This action adds a new cologne';
  }

  findAll() {
    try {
      return this.prisma.colognes.findMany();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.colognes.findMany({
        where: {
          id: id,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  update(id: number, updateCologneDto: UpdateCologneDto) {
    return `This action updates a #${id} cologne`;
  }

  remove(id: number) {
    return `This action removes a #${id} cologne`;
  }
}
