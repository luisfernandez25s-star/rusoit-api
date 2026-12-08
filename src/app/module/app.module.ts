import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { UsersModule } from '../../users/module/users.module';
import { VehicleModule } from '../../vehicle/module/vehicle.module';
import { VehicleRegistrationModule } from '../../vehicle_registration/module/vehicle_registration.module';
import { PrismaService } from '../../prisma.service';
import { DamagesModule } from '../../damages/module/damages.module';
import { TypeToVehiclesModule } from '../../type_to_vehicles/module/type_to_vehicles.module';
import { WorkShiftModule } from '../../work_shift/modules/work_shift.module';
import { AuthModule } from '../../auth/modules/auth.module';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { FolioModule } from 'src/folio/modules/folio.module';
import { BasesModule } from 'src/bases/modules/bases.module';
import { WorkForceModule } from 'src/work_force/modules/work_force.module';
import { TypeToolsModule } from 'src/type_tools/modules/type_tools.module';
import { ToolsModule } from 'src/tools/modules/tools.module';
import { TypeServicesModule } from 'src/type_services/modules/type_services.module';
import { ValizaModule } from 'src/valiza/modules/valiza.module';
import { ColognesModule } from 'src/colognes/modules/colognes.module';
import { OperativeInstallationsModule } from 'src/operative_installations/modules/operative_installations.module';
import { PositionPersonOnSciModule } from 'src/position_person_on_sci/modules/position_person_on_sci.module';
import { DisturbedPhenomsModule } from 'src/disturbed_phenoms/modules/disturbed_phenoms.module';
import { SciModule } from 'src/sci/modules/sci.module';
import { LocationsOperativeOnSciModule } from 'src/locations_operative_on_sci/modules/locations_operative_on_sci.module';
import { UsersOnSciModule } from 'src/users_on_sci/modules/users_on_sci.module';
import { BossOnSciModule } from 'src/boss_on_sci/modules/boss_on_sci.module';
import { InformationSciModule } from 'src/information_sci/modules/information_sci.module';
import { ResourceOnSciModule } from 'src/resource_on_sci/modules/resource_on_sci.module';
import { CorporationHeadquartersModule } from 'src/corporation_headquarters/modules/corporation_headquarters.module';
import { CorporationModule } from 'src/corporation/modules/corporation.module';
import { HeadquartersModule } from 'src/headquarters/modules/headquarters.module';

@Module({
  imports: [
    UsersModule,
    VehicleModule,
    VehicleRegistrationModule,
    DamagesModule,
    TypeToVehiclesModule,
    WorkShiftModule,
    AuthModule,
    FolioModule,
    BasesModule,
    WorkForceModule,
    TypeToolsModule,
    ToolsModule,
    TypeServicesModule,
    ValizaModule,
    ColognesModule,
    OperativeInstallationsModule,
    PositionPersonOnSciModule,
    DisturbedPhenomsModule,
    SciModule,
    LocationsOperativeOnSciModule,
    UsersOnSciModule,
    BossOnSciModule,
    InformationSciModule,
    ResourceOnSciModule,
    HeadquartersModule,
    CorporationModule,
    CorporationHeadquartersModule,
  ],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
