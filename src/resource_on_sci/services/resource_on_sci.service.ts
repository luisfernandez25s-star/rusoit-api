import { Injectable } from '@nestjs/common';
import { CreateResourceOnSciDto } from '../dto/create-resource_on_sci.dto';
import { UpdateResourceOnSciDto } from '../dto/update-resource_on_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ResourceOnSciService {
  constructor(private readonly prisma: PrismaService) {}
  create(createResourceOnSciDto: CreateResourceOnSciDto) {
    return 'This action adds a new resourceOnSci';
  }

  findAll() {
    try {
      return this.prisma.resource_on_sci.findMany();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.resource_on_sci.findMany({
        where: {
          id: id,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findAllBySci(id_sci: number) {
    try {
      return this.prisma.resource_on_sci.findMany({
        where: {
          id_sci: id_sci,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  update(id: number, updateResourceOnSciDto: UpdateResourceOnSciDto) {
    return `This action updates a #${id} resourceOnSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} resourceOnSci`;
  }
}
