import { TripulationDto } from './tripulation.dto';

export class WorkForceDto {
  id: number;
  id_work_shift: number;
  id_logistics_hubs: number | null;
  id_vehicle: number | null;
  date_work_shift: Date;
  notes?: string | null;
  tripulation?: TripulationDto[];
}
