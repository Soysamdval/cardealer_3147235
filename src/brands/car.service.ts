import { Injectable } from '@nestjs/common';
import { CreateCarDTO } from './dto/create-car.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CarService {
    constructor(private prisma: PrismaService) {

    }

    async create(newCar: CreateCarDTO) {
        return await this.prisma.car.create({
            data:{
                name: newCar.plate,
                release_date: new Date(),
                category_id: newCar.category_id,
                price: newCar.price,
                brand_id: newCar.brand_id
            }
        })
    }
}
