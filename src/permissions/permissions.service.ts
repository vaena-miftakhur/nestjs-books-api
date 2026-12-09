import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entities/permission.entity.js';
import { CreatePermissionsDto } from './dto/create-permissions.dto.js';

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private permissionRepository: Repository<Permission>,
    ) {}

    // mencari semua permission
    async findAll(): Promise<Permission[]> {
        return await this.permissionRepository.find({ order: { createdAt: 'DESC' } });
    }

    // mencari permission berdasarkan id
    async findOne(id: string): Promise<Permission> {
        const permission = await this.permissionRepository.findOne({ where: { id } });
        if (!permission) {
            throw new NotFoundException(`Permission ${id} tidak ditemukan`);
        }
        return permission;
    }

    // membuat permission baru (nama tidak boleh ganda -> 409)
    async create(dto: CreatePermissionsDto): Promise<Permission> {
        await this.checkDuplicate(dto.name);
        return await this.permissionRepository.save(this.permissionRepository.create(dto));
    }

    // mengubah permission berdasarkan id
    async update(id: string, dto: CreatePermissionsDto): Promise<Permission> {
        const permission = await this.findOne(id);
        if (dto.name !== permission.name) {
            await this.checkDuplicate(dto.name);
        }
        return await this.permissionRepository.save(this.permissionRepository.merge(permission, dto));
    }

    // menghapus permission (soft delete)
    async remove(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        await this.permissionRepository.softDelete(id);
        return { message: `Permission ${id} berhasil dihapus`, deletedId: id };
    }

    private async checkDuplicate(name: string) {
        const exist = await this.permissionRepository.findOneBy({ name });
        if (exist) {
            throw new ConflictException(`Permission ${name} sudah ada`);
        }
    }
}