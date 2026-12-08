import { Injectable } from '@nestjs/common';
import { CreateInformationSciDto } from '../dto/create-information_sci.dto';
import { UpdateInformationSciDto } from '../dto/update-information_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class InformationSciService {
  constructor(private prisma: PrismaService) {}

  async create(createInformationSciDto: CreateInformationSciDto) {
    try {
      const informationSci = await this.prisma.strategyes_tactics_notes_objetives_on_sci.create({
          data: createInformationSciDto,
        });
      return informationSci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const informationSci = await this.prisma.strategyes_tactics_notes_objetives_on_sci.findMany();
      return informationSci;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.strategyes_tactics_notes_objetives_on_sci.findMany({
        where: {
          id: id,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findAllByOneSCI(id_sci: number) {
    try {
      return this.prisma.strategyes_tactics_notes_objetives_on_sci.findMany({
        where: {
          id_sci: id_sci,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  update(id: number, updateInformationSciDto: UpdateInformationSciDto) {
    return `This action updates a #${id} informationSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} informationSci`;
  }
}
