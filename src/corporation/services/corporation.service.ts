import { Injectable } from '@nestjs/common';
import { CreateCorporationDto } from '../dto/create-corporation.dto';
import { UpdateCorporationDto } from '../dto/update-corporation.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class CorporationService {
  constructor(private prisma: PrismaService) {}
  create(createCorporationDto: CreateCorporationDto) {
    return 'This action adds a new corporation';
  }

  async findAll() {
    try {
      const corporation = await this.prisma.corporation.findMany();
      return corporation;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const corporation = await this.prisma.corporation.findUnique({
        where: { id },
      });
      return corporation;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateCorporationDto: UpdateCorporationDto) {
    return `This action updates a #${id} corporation`;
  }

  remove(id: number) {
    return `This action removes a #${id} corporation`;
  }
}
