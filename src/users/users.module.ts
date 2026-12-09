import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller.js';
import { UserAssignController } from './user-assign-controller.js';
import { UsersService } from './users.service.js';
import { UserRole } from './entities/user-role-entity.js';
import { Role } from '../roles/entities/role-entity.js';
import { User } from './entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User , Role, UserRole])],
  controllers: [UsersController, UserAssignController],
  providers: [UsersService],
})
export class UsersModule {}