import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomersService } from './customers.service.js';
import { CreateCustomersDto } from './dto/create-customers.dto.js';

@Controller('customers')
export class CustomersController {
    constructor(private readonly customersService: CustomersService) {}

    @Post()
    create(@Body() dto: CreateCustomersDto) {
        return this.customersService.create(dto);
    }

    @Get()
    findAll() {
        return this.customersService.findAll();
    }
}