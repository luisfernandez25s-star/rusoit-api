import { Injectable } from '@nestjs/common';
import { CreateBaseDto } from '../dto/create-base.dto';
//import { UpdateBaseDto } from '../dto/update-base.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class BasesService {
  constructor(private prisma: PrismaService) {}
  create(createBaseDto: CreateBaseDto) {
    return 'This action adds a new base';
  }

  findAll() {
    try {
      return this.prisma.logistics_hubs.findMany();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.logistics_hubs.findUnique({
        where: {
          id: id,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findOneByName(name: string) {
    try {
      return this.prisma.logistics_hubs.findUnique({
        where: {
          name: name,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  update(id: number) {
    return `pendiente a trabajar ${id}`;
  }

  remove(id: number) {
    try {
      const folioDelite = this.prisma.logistics_hubs.delete({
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
