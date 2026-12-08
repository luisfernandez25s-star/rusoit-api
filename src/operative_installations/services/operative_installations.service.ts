import { Injectable } from '@nestjs/common';
import { CreateOperativeInstallationDto } from '../dto/create-operative_installation.dto';
import { UpdateOperativeInstallationDto } from '../dto/update-operative_installation.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class OperativeInstallationsService {
  constructor(private prisma: PrismaService) {}
  create(createOperativeInstallationDto: CreateOperativeInstallationDto) {
    return 'This action adds a new operativeInstallation';
  }

  async findAll() {
    try {
      const typeInstallation =
        await this.prisma.operative_instalation_or_brigade.findMany();
      if (typeInstallation.length === 0) {
        return 'No vehicle registrations found';
      }
      return typeInstallation;
    } catch (error) {
      console.error('Error fetching vehicle registrations:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const sci = await this.prisma.operative_instalation_or_brigade.findMany({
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

  update(id: number, updateOperativeInstallationDto: UpdateOperativeInstallationDto) {
    return `This action updates a #${id} operativeInstallation`;
  }
}
