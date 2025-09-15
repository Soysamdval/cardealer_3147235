import { Module } from '@nestjs/common';
import { BrandsService } from './brands.service';
import { BrandsController } from './brands.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CarService } from './car.service';
import { servicecontroller } from './car/service.controller';
import { CarController } from './CarController';


@Module({
  imports: [PrismaModule],
  controllers: [BrandsController, CarController],
  providers: [BrandsService, CarService],
})
export class BrandsModule {}
