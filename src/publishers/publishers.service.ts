import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Publishers } from './entities/publishers-entity.js';
import { CreatePublishersDto } from './dto/create-publishers.dto.js';

@Injectable()
export class PublishersService {
    constructor(
        @InjectRepository(Publishers)
        private publisherRepository: Repository<Publishers>,
    ) {}

    async create(dto: CreatePublishersDto): Promise<Publishers> {
        return await this.publisherRepository.save(this.publisherRepository.create(dto));
    }

    async findAll(): Promise<Publishers[]> {
        return await this.publisherRepository.find({ order: { createdAt: 'DESC' } });
    }
}