import { Injectable } from '@nestjs/common';
import { CreateHeadquartersDto } from '../dto/create-headquarters.dto';
import { UpdateHeadquartersDto } from '../dto/update-headquarters.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class HeadquartersService {
  constructor(private prisma: PrismaService) {}
  create(createHeadquartersDto: CreateHeadquartersDto) {
    return 'This action adds a new headquarters';
  }

  async findAll() {
    try {
      const headquarters = await this.prisma.headquarters.findMany();
      return headquarters;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const headquarters = await this.prisma.headquarters.findUnique({
        where: { id },
      });
      return headquarters;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateHeadquartersDto: UpdateHeadquartersDto) {
    return `This action updates a #${id} headquarters`;
  }

  remove(id: number) {
    return `This action removes a #${id} headquarters`;
  }
}
