import { Injectable } from '@nestjs/common';
import { CreateToolDto } from '../dto/create-tool.dto';
import { UpdateToolDto } from '../dto/update-tool.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ToolsService {
  constructor(private prisma: PrismaService) {}
  create(createToolDto: CreateToolDto) {    return 'This action adds a new tool';
  }

  async findAll() {
    try {
      const typeTools = await this.prisma.tools.findMany();
      if (typeTools.length === 0) {
        return 'No vehicle registrations found';
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const typeTools = await this.prisma.tools.findMany({
        where: { id: id },
      });
      if (typeTools.length === 0) {
        return 'No vehicle registrations found';
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOneByType(id_type: number) {
    try {
      const typeTools = await this.prisma.tools.findMany({
        where: { id_type: id_type },
      });
      if (typeTools.length === 0) {
        return 'No vehicle registrations found';
      }
      return typeTools;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  update(id: number, updateToolDto: UpdateToolDto) {
    return `This action updates a #${id} tool`;
  }

  remove(id: number) {
    return `This action removes a #${id} tool`;
  }
}
