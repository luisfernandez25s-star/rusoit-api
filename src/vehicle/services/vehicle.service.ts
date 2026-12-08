import { Injectable } from '@nestjs/common';
import { CreateVehicleDto } from '../dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../dto/update-vehicle.dto';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async create(createVehicleDto: CreateVehicleDto) {
    const newPlaceShelter = await this.prisma.place_shelter.create({
      data: { type: 'vehicle' },
    });

    return await this.prisma.vehicles.create({
      data: {
        number_unit: createVehicleDto.number_unit,
        cover_img: createVehicleDto.cover_img,
        left_img: createVehicleDto.left_img,
        up_img: createVehicleDto.up_img,
        front_img: createVehicleDto.front_img,
        back_img: createVehicleDto.back_img,
        kilometers: createVehicleDto.kilometers,
        kilometers_to_service: createVehicleDto.kilometers_to_service,
        date_register: createVehicleDto.date_register,
        vehicle_license_plates: createVehicleDto.vehicle_license_plates,
        status: createVehicleDto.status,
        model: createVehicleDto.model,
        card_brand: createVehicleDto.card_brand,
        id_type: createVehicleDto.id_type,
        id_place_shelter: newPlaceShelter.id,
      },
    });
  }

  async findAll() {
    try {
      return await this.prisma.vehicles.findMany();
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      throw error;
    }
  }

  async findOne(numberVehicle: number) {
    try {
      return await this.prisma.vehicles.findFirst({
        where: { number_unit: numberVehicle },
      });
    } catch (error) {
      console.error('Error fetching vehicle:', error);
      throw error;
    }
  }

  async update(id: number, updateVehicleDto: UpdateVehicleDto) {
    try {
      return await this.prisma.vehicles.update({
        where: { number_unit: id },
        data: updateVehicleDto,
      });
    } catch (error) {
      console.error('Error updating vehicle:', error);
      throw error;
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.vehicles.delete({
        where: { number_unit: id },
      });
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      throw error;
    }
  }
}
