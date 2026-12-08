import { Injectable } from '@nestjs/common';
import { CreateCorporationHeadquarterDto } from '../dto/create-corporation_headquarter.dto';
import { UpdateCorporationHeadquarterDto } from '../dto/update-corporation_headquarter.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class CorporationHeadquartersService {
  constructor(private prisma: PrismaService) {}
  create(createCorporationHeadquarterDto: CreateCorporationHeadquarterDto) {
    return 'This action adds a new corporationHeadquarter';
  }

  async findAll() {
    try {
      const corporation_headquarters = await this.prisma.corporation_headquarters.findMany();
      return corporation_headquarters;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const corporation_headquarters = await this.prisma.corporation_headquarters.findUnique({
          where: { id },
        });
      return corporation_headquarters;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateCorporationHeadquarterDto: UpdateCorporationHeadquarterDto) {
    return `This action updates a #${id} corporationHeadquarter`;
  }

  remove(id: number) {
    return `This action removes a #${id} corporationHeadquarter`;
  }
}
