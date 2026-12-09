import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PermissionsService } from './permissions.service.js';
import { CreatePermissionsDto } from './dto/create-permissions.dto.js';

@Controller('permissions')
export class PermissionsController {
    constructor(private readonly permissionsService: PermissionsService) {}

    @Get()
    findAll() {
        return this.permissionsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.permissionsService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreatePermissionsDto) {
        return this.permissionsService.create(dto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: CreatePermissionsDto) {
        return this.permissionsService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.permissionsService.remove(id);
    }
}