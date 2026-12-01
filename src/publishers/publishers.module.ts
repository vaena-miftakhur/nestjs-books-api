import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Publishers } from './entities/publishers-entity.js';
import { PublishersService } from './publishers.service.js';
import { PublishersController } from './publishers.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([Publishers])],
    controllers: [PublishersController],
    providers: [PublishersService],
})
export class PublishersModule {}