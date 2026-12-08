import { Injectable } from '@nestjs/common';
import { CreateDisturbedPhenomDto } from '../dto/create-disturbed_phenom.dto';
import { UpdateDisturbedPhenomDto } from '../dto/update-disturbed_phenom.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class DisturbedPhenomsService {
  constructor(private prisma: PrismaService) {}
  create(createDisturbedPhenomDto: CreateDisturbedPhenomDto) {
    return 'This action adds a new disturbedPhenom';
  }

  async findAll() {
    try {
      const disturbing_phenomens = await this.prisma.disturbing_phenomens.findMany();
      if (disturbing_phenomens.length === 0) {
        return 'No vehicle registrations found';
      }
      return disturbing_phenomens;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const disturbing_phenomens = await this.prisma.disturbing_phenomens.findMany({
          where: { id: id },
        });
      if (disturbing_phenomens.length === 0) {
        return 'No vehicle registrations found';
      }
      return disturbing_phenomens;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateDisturbedPhenomDto: UpdateDisturbedPhenomDto) {
    return `This action updates a #${id} disturbedPhenom`;
  }

  remove(id: number) {
    return `This action removes a #${id} disturbedPhenom`;
  }
}
