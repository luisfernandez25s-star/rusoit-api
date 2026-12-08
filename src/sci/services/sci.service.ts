import { Injectable } from '@nestjs/common';
import { CreateSciDto } from '../dto/create-sci.dto';
import { UpdateSciDto } from '../dto/update-sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class SciService {
  constructor(private prisma: PrismaService) {}

  async create(createSciDto: CreateSciDto) {
    try {
      const sci = await this.prisma.sci.create({
        data: {
          name: createSciDto.name,
          ubication: createSciDto.ubication,
          description: createSciDto.description,
          id_disturbing_phenomen: createSciDto.id_disturbing_phenomen,
          date_to_start: createSciDto.date_to_start,
          time_to_start: createSciDto.time_to_start,
          status: createSciDto.status,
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
      const sci = await this.prisma.sci.findMany();
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findAllActive() {
    try {
      const sci = await this.prisma.sci.findMany({
        where: {
          OR: [{ status: 'active' }, { status: 'activo' }],
        },
      });
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const sci = await this.prisma.sci.findMany({
        where: { id: id },
      });
      if (sci.length === 0) {
        return 'No vehicle registrations found';
      }
      return sci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateSciDto: UpdateSciDto) {
    return `This action updates a #${id} sci`;
  }

  remove(id: number) {
    try {
      const folioDelite = this.prisma.sci.delete({
        where: {
          id: id,
        },
      });
      return folioDelite;
    } catch (error) {
      console.error('Error creando vehículo:', error);
      throw error;
    }
  }
}
