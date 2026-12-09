import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role-entity.js';
import { RolePermission } from './entities/role-permission-entity.js';
import { Permission } from '../permissions/entities/permission.entity.js';
import { RolesService } from './roles.service.js';
import { RolesController } from './roles.controller.js';
import { RoleAssignController } from './role-assign.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([Role, Permission, RolePermission])],
    controllers: [RolesController, RoleAssignController],
    providers: [RolesService],
    exports: [RolesService],
})
export class RolesModule {}