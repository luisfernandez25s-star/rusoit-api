import { Injectable } from '@nestjs/common';
import { CreateTypeServiceDto } from '../dto/create-type_service.dto';
import { UpdateTypeServiceDto } from '../dto/update-type_service.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TypeServicesService {
  constructor(private prisma: PrismaService) {}
  create(createTypeServiceDto: CreateTypeServiceDto) {
    return 'This action adds a new typeService';
  }

  async findAll() {
    try {
      const typeServices = await this.prisma.type_to_services.findMany();
      if (typeServices.length === 0) {
        return 'Types service not found';
      }
      return typeServices;
    } catch (error) {
      console.error('Error fetching service registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const typeServices = await this.prisma.type_to_services.findMany({
        where: {
          id: id,
        },
      });
      if (typeServices.length === 0) {
        return 'Type service not found';
      }
      return typeServices;
    } catch (error) {
      console.error('Error fetching service registrations:', error);
      throw error;
    }
  }

  update(id: number, updateTypeServiceDto: UpdateTypeServiceDto) {
    return `This action updates a #${id} typeService`;
  }

  remove(id: number) {
    return `This action removes a #${id} typeService`;
  }
}
