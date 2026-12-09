import { Body, Controller, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { AssignRoleDto } from './dto/assign-role.dto.js';

@Controller('user')
export class UserAssignController {
    constructor(private readonly usersService: UsersService) {}

    @Post(':id/assign-role')
    assignRole(@Param('id') id: string, @Body() dto: AssignRoleDto) {
        return this.usersService.assignRole(id, dto.role);
    }
}