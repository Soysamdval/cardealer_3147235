import {
    Controller,
    Post,
    Body
} from "@nestjs/common";
import { CreateCarDTO } from "./dto/create-car.dto";
import { CarService } from "./car.service";



@Controller('cars')
export class CarController {

    constructor(private carService: CarService) {

    }

    @Post()
    create(@Body() newCar: CreateCarDTO) {
        return this.carService.create(newCar)
    }
}