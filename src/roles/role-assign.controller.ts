import { Body, Controller, Param, Post } from '@nestjs/common';
import { RolesService } from './roles.service.js';
import { AssignPermissionDto } from './dto/assign-permission.dto.js';

@Controller('role')
export class RoleAssignController {
    constructor(private readonly rolesService: RolesService) {}

    @Post(':id/assign-permission')
    assignPermission(@Param('id') id: string, @Body() dto: AssignPermissionDto) {
        return this.rolesService.assignPermission(id, dto.permission);
    }
}