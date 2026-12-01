import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Authors } from './entities/authors-entity.js';
import { AuthorsService } from './authors.service.js';
import { AuthorsController } from './authors.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Authors])],
  controllers: [AuthorsController],
  providers: [AuthorsService],
})
export class AuthorsModule {}
