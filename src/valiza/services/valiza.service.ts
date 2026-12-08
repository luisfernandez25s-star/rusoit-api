import { Injectable } from '@nestjs/common';
import { CreateValizaDto } from '../dto/create-valiza.dto';
import { UpdateValizaDto } from '../dto/update-valiza.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ValizaService {
  constructor(private prisma: PrismaService) {}
  create(createValizaDto: CreateValizaDto) {
    return 'This action adds a new valiza';
  }

  findAll() {
    try {
      return this.prisma.valiza_ubication.findMany();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findAllActives() {
    try {
      return this.prisma.valiza_ubication.findMany({
        where: {
          status: 'active',
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findOne(id: number) {
    try {
      return this.prisma.valiza_ubication.findMany({ where: { id:id } });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async toggleStatus(id: number) {
    try {
      const valiza = await this.prisma.valiza_ubication.findUnique({
        where: { id },
        select: { status: true },
      });

      if (!valiza) throw new Error('Valiza no encontrada');

      const newStatus = valiza.status === 'active' ? 'inactive' : 'active';

      return await this.prisma.valiza_ubication.update({
        where: { id },
        data: { status: newStatus },
      });
    } catch (error) {
      console.error('Error toggling valiza status:', error);
      throw error;
    }
  }

  async updateLocalitation(id: number, localitation: string) {
    try {
      return await this.prisma.valiza_ubication.update({
        where: { id },
        data: {
          last_localization: localitation,
          last_time: new Date().toISOString(), // <-- convertir a string
          status: 'active',                  // opcional si quieres que siempre quede activa
        },
      });
    } catch (error) {
      console.error('Error updating valiza:', error);
      throw error;
    }
  }

  remove(id: number) {
    return `This action removes a #${id} valiza`;
  }
}
