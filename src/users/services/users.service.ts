import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    try {
      return this.prisma.users.findMany({
        include: {
          employees: {
            include: {
              work_shift: true,
            },
          },
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  findAllByShift(shift: string) {
    return this.prisma.users.findMany({
      where: {
        employees: {
          is: {
            work_shift: {
              is: {
                name: shift.toUpperCase(),
              },
            },
          },
        },
      },
      include: {
        employees: {
          include: {
            work_shift: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    try {
      return this.prisma.users.findMany({
        where: { id: id },
        include: {
          employees: {
            include: {
              work_shift: true,
            },
          },
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async findOneByEmployeeNumber(employeeNumber: string) {
    try {
      return await this.prisma.employees.findUnique({
        where: {
          employee_number: employeeNumber,
        },
        include: {
          users: true,
          work_shift: true,
        },
      });
    } catch (error) {
      console.error('Error fetching user by employee number:', error);
      throw error;
    }
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
