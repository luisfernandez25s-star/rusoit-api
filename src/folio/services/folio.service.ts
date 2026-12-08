import { Injectable } from '@nestjs/common';
import { CreateFolioDto } from '../dto/create-folio.dto';
import { SearchWithFiltersFolioDto } from '../dto/serch-with-filters-folio.dto';
import { PrismaService } from '../../prisma.service';
import { SearchGroupByDateFolioDto } from '../dto/serch-group-byDate-foli.dto';
import { services } from '@prisma/client';
@Injectable()
export class FolioService {
  constructor(private prisma: PrismaService) {}

  async create(createFolioDto: CreateFolioDto) {
    try {
      const { personal_on_a_service, ...serviceData } = createFolioDto;

      return await this.prisma.services.create({
        data: {
          ...serviceData,
          personal_on_a_service: personal_on_a_service
            ? {
                create: personal_on_a_service.map(person => ({
                  position_on_service: person.position_on_service,
                  users: {
                    connect: { id: person.id_user! },
                  },
                })),
              }
            : undefined,
        },
        include: {
          personal_on_a_service: true,
        },
      });
    } catch (error) {
      console.error('Error creando servicio:', error);
      throw error;
    }
  }

  async findAll(): Promise<services[]> {
    try {
      return this.prisma.services.findMany({
        include: {
          personal_on_a_service: true,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async findLast() {
    const last = await this.prisma.services.findFirst({
      orderBy: { id: 'desc' },
      select: { id: true },
    });
    return { id: last?.id ?? null };
  }

  async findOne(id: number) {
    try {
      return this.prisma.services.findUnique({
        where: {
          id: id,
        },
        include: {
          personal_on_a_service: true,
        },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async findWithFilters(filters: SearchWithFiltersFolioDto) {
    const where: any = {};

    if (filters.date_from || filters.date_to) {
      where.date_to_open = {};

      if (filters.date_from) {
        where.date_to_open.gte = new Date(filters.date_from);
      }

      if (filters.date_to) {
        where.date_to_open.lte = new Date(filters.date_to);
      }
    }

    const numericFields = [
      'id',
      'user_id',
      'vehicle_id',
      'kilometers',
      'driver',
      'id_type_service',
      'first_firefighter',
      'second_firefighter',
      'third_firefighter',
      'close_kilometers',
      'kilometers_traveled',
    ];

    numericFields.forEach((field) => {
      const value = filters[field];

      if (value !== undefined && value !== null && value !== '') {
        where[field] = Number(value);
      }
    });

    const stringFields = [
      'folio',
      'cologne',
      'stret',
      'crossing',
      'reporter',
      'phone_reporter',
      'close_type',
      'general_and_conclusion',
      'status',
    ];

    stringFields.forEach((field) => {
      const value = filters[field];

      if (value && value.trim() !== '') {
        where[field] = {
          contains: value,
          mode: 'insensitive',
        };
      }
    });

    return this.prisma.services.findMany({
      where,
      orderBy: {
        date_to_open: 'desc',
      },
      include: {
        personal_on_a_service: true,
      },
    });
  }

  async countByTypeService(filters: SearchGroupByDateFolioDto) {
    const { date_from, date_to } = filters;

    return this.prisma.services.groupBy({
      by: ['id_type_service'],
      where: {
        ...(date_from || date_to
          ? {
              date_to_open: {
                ...(date_from && { gte: new Date(date_from) }),
                ...(date_to && { lte: new Date(date_to) }),
              },
            }
          : {}),
      },
      _count: true,
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });
  }

  async countByStatus(filters: SearchGroupByDateFolioDto) {
    const { date_from, date_to } = filters;

    return this.prisma.services.groupBy({
      by: ['status'],
      where: {
        ...(date_from || date_to
          ? {
              date_to_open: {
                ...(date_from && { gte: new Date(date_from) }),
                ...(date_to && { lte: new Date(date_to) }),
              },
            }
          : {}),
      },
      _count: true,
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });
  }

  async countByEachCologne(filters: SearchGroupByDateFolioDto, status: string) {
    const { date_from, date_to } = filters;
    if (status === 'todas') {
      return this.prisma.services.groupBy({
        by: ['id_cologne'],
        where: {
          ...(date_from || date_to
            ? {
                date_to_open: {
                  ...(date_from && { gte: new Date(date_from) }),
                  ...(date_to && { lte: new Date(date_to) }),
                },
              }
            : {}),
        },
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
      });
    } else {
      return this.prisma.services.groupBy({
        by: ['id_cologne'],
        where: {
          ...(date_from || date_to
            ? {
                date_to_open: {
                  ...(date_from && { gte: new Date(date_from) }),
                  ...(date_to && { lte: new Date(date_to) }),
                },
              }
            : {}),
          status: status,
        },
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
      });
    }
  }

  async countByCologne(filters: SearchGroupByDateFolioDto, id_cologne: number) {
    const { date_from, date_to } = filters;

    return this.prisma.services.groupBy({
      by: ['id_type_service'],
      where: {
        ...(date_from || date_to
          ? {
              date_to_open: {
                ...(date_from && { gte: new Date(date_from) }),
                ...(date_to && { lte: new Date(date_to) }),
              },
            }
          : {}),
        id_cologne: id_cologne,
      },
      _count: true,
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });
  }

  async countByStatusOnCologne(
    filters: SearchGroupByDateFolioDto,
    id_cologne: number,
  ) {
    const { date_from, date_to } = filters;

    return this.prisma.services.groupBy({
      by: ['status'],
      where: {
        ...(date_from || date_to
          ? {
              date_to_open: {
                ...(date_from && { gte: new Date(date_from) }),
                ...(date_to && { lte: new Date(date_to) }),
              },
            }
          : {}),
        id_cologne: id_cologne,
      },
      _count: true,
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });
  }

  getAllColognes() {
    try {
      const colognes = this.prisma.services.groupBy({
        by: ['id_cologne'],
      });
      return colognes;
    } catch (error) {
      console.error('Error creando vehículo:', error);
      throw error;
    }
  }

  async findOneAtiveServiceByUnid(vehicle_id: number) {
    return this.prisma.services.findFirst({
      where: {
        vehicle_id: vehicle_id,
        status: 'en curso',
      },
      include: {
        personal_on_a_service: true,
      },
    });
  }

  updateReferencesService(
    id: number,
    updateReferenceServiceDto,
  ): Promise<services> {
    try {
      const updatedService = this.prisma.services.update({
        where: {
          id: id,
        },
        data: updateReferenceServiceDto
      });
      return updatedService;
    } catch (error) {
      console.error('Error actualizando servicio:', error);
      throw error;
    }
  }

  updateClosingService(id: number, updtaeClosingServiceDto): Promise<services> {
    try {
      const updatedService = this.prisma.services.update({
        where: {
          id: id,
        },
        data: updtaeClosingServiceDto
      });

      return updatedService;
    } catch (error) {
      console.error('Error actualizando servicio:', error);
      throw error;
    }
  }

  addedSummaryService(id: number, summaryCloseServiceDto): Promise<services> {
    try {
      const updatedService = this.prisma.services.update({
        where: {
          id: id,
        },
        data: {
          summary: summaryCloseServiceDto.summary
        },
      });

      return updatedService;
    } catch (error) {
      console.error('Error actualizando servicio:', error);
      throw error;
    }
  }

  remove(id: number) {
    try {
      const folioDelite = this.prisma.services.delete({
        where: {
          id: id,
        },
      });
      return folioDelite;
    } catch (error) {
      console.error('Error creando vehículo:', error);
      throw error;
    }
  }
}
