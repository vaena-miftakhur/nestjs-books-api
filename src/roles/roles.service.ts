import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role-entity.js';
import { CreateRolesDto } from './dto/create-roles.dto.js';
import { Permission } from '../permissions/entities/permission.entity.js';
import { RolePermission } from '../permissions/entities/role-permission.entity.js';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private roleRepository: Repository<Role>,
        @InjectRepository(Permission)
        private permissionRepository: Repository<Permission>,
        @InjectRepository(RolePermission)
        private rolePermissionRepository: Repository<RolePermission>,
    ) {}

    // mencari semua role
    async findAll(): Promise<Role[]> {
        return await this.roleRepository.find({ order: { createdAt: 'DESC' } });
    }

    // mencari role berdasarkan id
    async findOne(id: string): Promise<Role> {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException(`Role ${id} tidak ditemukan`);
        }
        return role;
    }

    // membuat role baru (nama tidak boleh ganda -> 409)
    async create(dto: CreateRolesDto): Promise<Role> {
        await this.checkDuplicate(dto.name);
        return await this.roleRepository.save(this.roleRepository.create(dto));
    }

    // mengubah role berdasarkan id
    async update(id: string, dto: CreateRolesDto): Promise<Role> {
        const role = await this.findOne(id);
        if (dto.name !== role.name) {
            await this.checkDuplicate(dto.name);
        }
        return await this.roleRepository.save(this.roleRepository.merge(role, dto));
    }

    // menghapus role (soft delete)
    async remove(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        await this.roleRepository.softDelete(id);
        return { message: `Role ${id} berhasil dihapus`, deletedId: id };
    }

    private async checkDuplicate(name: string) {
        const exist = await this.roleRepository.findOneBy({ name });
        if (exist) {
            throw new ConflictException(`Role ${name} sudah ada`);
        }
    }

    // menetapkan permission kepada role
    async assignPermission(roleId: string, permissionId: string) {
        await this.findOne(roleId); // 404 jika role tidak ada

        const permission = await this.permissionRepository.findOneBy({ id: permissionId });
        if (!permission) {
            throw new NotFoundException(`Permission ${permissionId} tidak ditemukan`);
        }

        const exist = await this.rolePermissionRepository.findOneBy({
            role_id: roleId,
            permission_id: permissionId,
        });
        if (exist) {
            throw new ConflictException('Permission sudah ditetapkan pada role ini');
        }

        await this.rolePermissionRepository.save(
            this.rolePermissionRepository.create({ role_id: roleId, permission_id: permissionId }),
        );

        return { message: 'Permission berhasil ditetapkan ke role', role_id: roleId, permission_id: permissionId };
    }
}