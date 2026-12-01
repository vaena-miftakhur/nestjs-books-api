import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customers } from './entities/customers-entity.js';
import { CreateCustomersDto } from './dto/create-customers.dto.js';

@Injectable()
export class CustomersService {
    constructor(
        @InjectRepository(Customers)
        private customerRepository: Repository<Customers>,
    ) {}

    async create(dto: CreateCustomersDto): Promise<Customers> {
        return await this.customerRepository.save(this.customerRepository.create(dto));
    }

    async findAll(): Promise<Customers[]> {
        return await this.customerRepository.find({ order: { createdAt: 'DESC' } });
    }
}