import { Injectable } from '@nestjs/common';
import { CreateLocationsOperativeOnSciDto } from '../dto/create-locations_operative_on_sci.dto';
import { UpdateLocationsOperativeOnSciDto } from '../dto/update-locations_operative_on_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class LocationsOperativeOnSciService {
  constructor(private prisma: PrismaService) {}
  async create(
    createLocationsOperativeOnSciDto: CreateLocationsOperativeOnSciDto,
  ) {
    try {
      const sci = await this.prisma.location_operatives_on_sci.create({
        data: {
          ...createLocationsOperativeOnSciDto,
        },
      });
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const sci = await this.prisma.location_operatives_on_sci.findMany();
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findAllInstallationBySCI(id_sci: number) {
    try {
      const sci = await this.prisma.location_operatives_on_sci.findMany({
        where: {
          id_sci: id_sci,
        },
      });
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} locationsOperativeOnSci`;
  }

  update(id: number, updateLocationsOperativeOnSciDto: UpdateLocationsOperativeOnSciDto) {
    return `This action updates a #${id} locationsOperativeOnSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} locationsOperativeOnSci`;
  }
}
