import { Injectable } from '@nestjs/common';
import { CreateTypeToolDto } from '../dto/create-type_tool.dto';
import { UpdateTypeToolDto } from '../dto/update-type_tool.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TypeToolsService {
  constructor(private prisma: PrismaService) {}
  create(createTypeToolDto: CreateTypeToolDto) {
    return 'This action adds a new typeTool';
  }

  async findAll() {
    try {
      const typeTools = await this.prisma.type_tool_equipment.findMany();
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const typeTools = await this.prisma.type_tool_equipment.findMany({
        where: {
          id: id,
        },
      });
      if (typeTools.length === 0) {
        throw new Error('No vehicle registrations found');
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOneByName(name: string) {
    try {
      const typeTools = await this.prisma.type_tool_equipment.findMany({
        where: {
          name: name,
        },
      });
      if (typeTools.length === 0) {
        throw new Error('No vehicle registrations found');
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateTypeToolDto: UpdateTypeToolDto) {
    return `This action updates a #${id} typeTool`;
  }

  remove(id: number) {
    return `This action removes a #${id} typeTool`;
  }
}
