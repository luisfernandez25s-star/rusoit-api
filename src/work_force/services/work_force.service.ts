import { Injectable } from '@nestjs/common';
import { CreateWorkForceDto } from '../dto/create-work_force.dto';
import { UpdateWorkForceDto } from '../dto/update-work_force.dto';
import { PrismaService } from 'src/prisma.service';
import { WorkForceDto } from '../dto/WorkForce.dto';

@Injectable()
export class WorkForceService {
  constructor(private prisma: PrismaService) {}
  async create(createWorkForceDto: CreateWorkForceDto) {
    try {
      const newWorkShifth = await this.prisma.work_force.create({
        data: {
          id_work_shift: createWorkForceDto.id_work_shift,
          id_logistics_hubs: createWorkForceDto.id_logistics_hubs,
          id_vehicle: createWorkForceDto.id_vehicle,
          date_work_shift: createWorkForceDto.date_work_shift,
          notes: createWorkForceDto.notes,
          personal_on_a_workforce: {
            create:
              createWorkForceDto.personal_on_work_force?.map((person) => ({
                id_user: person.id_user,
                position_on_work_force: person.position_on_work_force,
              })) ?? [],
          },
        },
        include: {
          personal_on_a_workforce: true,
        },
      });

      return newWorkShifth;
    } catch (error) {
      console.error(error);
      throw new Error('Not possible to create new work shift');
    }
  }

  async findAll(): Promise<WorkForceDto[]> {
    try {
      const workForces = await this.prisma.work_force.findMany({
        include: {
          personal_on_a_workforce: true,
        },
      });

      return workForces;
    } catch (error) {
      console.error('Error fetching work forces:', error);
      throw error;
    }
  }

  async findOne(date: string, idWordShift: number): Promise<WorkForceDto[]> {
    try {
      const start = new Date(`${date}T00:00:00.000Z`);
      const end = new Date(`${date}T23:59:59.999Z`);

      const vehicles = await this.prisma.work_force.findMany({
        where: {
          date_work_shift: {
            gte: start,
            lte: end,
          },
          id_work_shift: idWordShift,
        },
        include: {
          personal_on_a_workforce: true,
        },
      });

      return vehicles;
    } catch (error) {
      console.error('Error fetching vehicle registration:', error);
      throw error;
    }
  }

  async findOneForUnit(date: string, idUnit: number): Promise<WorkForceDto[]> {
    try {
      const start = new Date(`${date}T00:00:00.000Z`);
      const end = new Date(`${date}T23:59:59.999Z`);

      const vehicles = await this.prisma.work_force.findMany({
        where: {
          date_work_shift: {
            gte: start,
            lte: end,
          },
          id_vehicle: idUnit,
        },
        include: {
          personal_on_a_workforce: true,
        },
      });

      return vehicles;
    } catch (error) {
      console.error('Error fetching vehicle registration:', error);
      throw error;
    }
  }

  update(id: number, updateWorkForceDto: UpdateWorkForceDto) {
    return `This action updates a #${id} workForce`;
  }

  async remove(id: number) {
    try {
      return await this.prisma.work_force.delete({
        where: { id: id },
      });
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      throw error;
    }
  }
}
