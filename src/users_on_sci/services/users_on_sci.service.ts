import { Injectable } from '@nestjs/common';
import { CreateUsersOnSciDto } from '../dto/create-users_on_sci.dto';
import { UpdateUsersOnSciDto } from '../dto/update-users_on_sci.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UsersOnSciService {
  constructor(private prisma: PrismaService) {}
  async create(createUsersOnSciDto: CreateUsersOnSciDto) {
    try {
      const { id_user_boss, ...dataWithoutBoss } = createUsersOnSciDto;

      const userOnSci = await this.prisma.user_on_sci.create({
        data: {
          ...dataWithoutBoss,
          status: 'activo',
        },
      });

      if (id_user_boss) {
        await this.prisma.boos_to_user_on_sci.create({
          data: {
            id_user_boos: id_user_boss,
            id_user_on_sci: userOnSci.id,
          },
        });
      }

      return userOnSci;
    } catch (error) {
      console.error('Error creating user on SCI:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const usersOnSCI = await this.prisma.user_on_sci.findMany({
        include: {
          bosses: {
            select: {
              id_user_boos: true,
            },
          },

          subordinates: {
            select: {
              id_user_on_sci: true,
            },
          },
        },
      });
      return usersOnSCI;
    } catch (error) {
      console.error('Error fetching users on sci:', error);
      throw error;
    }
  }

  async findOne(id_user: number) {
    try {
      const usersOnSCI = await this.prisma.user_on_sci.findMany({
        where: {
          id_user: id_user,
        },
        include: {
          bosses: {
            select: {
              id_user_boos: true,
            },
          },

          subordinates: {
            select: {
              id_user_on_sci: true,
            },
          },
        },
      });
      return usersOnSCI;
    } catch (error) {
      console.error('Error fetching users on sci:', error);
      throw error;
    }
  }

  async findAllUsersByOneSCI(id_sci: number) {
    try {
      const usersOnSCI = await this.prisma.user_on_sci.findMany({
        where: {
          id_sci: id_sci,
        },
        include: {
          bosses: {
            select: {
              id_user_boos: true,
            },
          },

          subordinates: {
            select: {
              id_user_on_sci: true,
            },
          },
        },
      });
      return usersOnSCI;
    } catch (error) {
      console.error('Error fetching users on sci:', error);
      throw error;
    }
  }

  update(id: number, updateUsersOnSciDto: UpdateUsersOnSciDto) {
    return `This action updates a #${id} usersOnSci`;
  }

  remove(id: number) {
    return `This action removes a #${id} usersOnSci`;
  }
}
