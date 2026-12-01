import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customers } from './entities/customers-entity.js';
import { CustomersService } from './customers.service.js';
import { CustomersController } from './customers.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([Customers])],
    controllers: [CustomersController],
    providers: [CustomersService],
})
export class CustomersModule {}