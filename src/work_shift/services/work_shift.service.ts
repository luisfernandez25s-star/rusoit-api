import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateWorkShiftDto } from '../dto/create-work_shift.dto';
import { UpdateWorkShiftDto } from '../dto/update-work_shift.dto';

function timeToDate(time: string): Date {
  const normalized = time.length === 5 ? `${time}:00` : time;
  return new Date(`1970-01-01T${normalized}Z`);
}

function dateToTime(date: Date): string {
  return date.toISOString().substring(11, 19);
}

@Injectable()
export class WorkShiftService {
  constructor(private prisma: PrismaService) {}

  async create(createWorkShiftDto: CreateWorkShiftDto) {
    try {
      const newShift = await this.prisma.work_shift.create({
        data: {
          name: createWorkShiftDto.name,
          workday: createWorkShiftDto.workday,
          time_start: timeToDate(createWorkShiftDto.time_start),
          working_time: timeToDate(createWorkShiftDto.working_time),
          operative_personal: createWorkShiftDto.operative_personal ?? 0,
          in_operative_personal: createWorkShiftDto.in_operative_personal ?? 0,
        },
      });

      return {
        id: newShift.id,
        name: newShift.name,
        workday: newShift.workday,
        time_start: dateToTime(newShift.time_start),
        working_time: dateToTime(newShift.working_time),
        operative_personal: newShift.operative_personal,
        in_operative_personal: newShift.in_operative_personal,
      };
    } catch (error) {
      console.error('Error creating work shift:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const workShifts = await this.prisma.work_shift.findMany();

      return workShifts.map((shift) => ({
        id: shift.id,
        name: shift.name,
        workday: shift.workday,
        time_start: dateToTime(shift.time_start),
        working_time: dateToTime(shift.working_time),
        operative_personal: shift.operative_personal,
        in_operative_personal: shift.in_operative_personal,
      }));
    } catch (error) {
      console.error('Error fetching work shifts:', error);
      throw error;
    }
  }

  async findOne(id: number) {
    const shift = await this.prisma.work_shift.findUnique({
      where: { id },
    });

    if (!shift) return null;

    return {
      id: shift.id,
      name: shift.name,
      workday: shift.workday,
      time_start: dateToTime(shift.time_start),
      working_time: dateToTime(shift.working_time),
      operative_personal: shift.operative_personal,
      in_operative_personal: shift.in_operative_personal,
    };
  }

  async update(id: number, updateWorkShiftDto: UpdateWorkShiftDto) {
    const updated = await this.prisma.work_shift.update({
      where: { id },
      data: {
        ...(updateWorkShiftDto.name && { name: updateWorkShiftDto.name }),
        ...(updateWorkShiftDto.workday && {
          workday: updateWorkShiftDto.workday,
        }),
        ...(updateWorkShiftDto.time_start && {
          time_start: timeToDate(updateWorkShiftDto.time_start),
        }),
        ...(updateWorkShiftDto.working_time && {
          working_time: timeToDate(updateWorkShiftDto.working_time),
        }),
        ...(updateWorkShiftDto.operative_personal !== undefined && {
          operative_personal: updateWorkShiftDto.operative_personal,
        }),
        ...(updateWorkShiftDto.in_operative_personal !== undefined && {
          in_operative_personal: updateWorkShiftDto.in_operative_personal,
        }),
      },
    });

    return {
      id: updated.id,
      name: updated.name,
      workday: updated.workday,
      time_start: dateToTime(updated.time_start),
      working_time: dateToTime(updated.working_time),
      operative_personal: updated.operative_personal,
      in_operative_personal: updated.in_operative_personal,
    };
  }

  async remove(id: number) {
    return this.prisma.work_shift.delete({
      where: { id },
    });
  }
}
