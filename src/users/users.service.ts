import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { UserRole } from './entities/user-role-entity.js';
import { Role } from '../roles/entities/role-entity.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Role)
        private roleRepository: Repository<Role>,
        @InjectRepository(UserRole)
        private userRoleRepository: Repository<UserRole>,
    ) {}

    // mencari user berdasarkan id
    async findOne(id: string): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException(`User ${id} tidak ditemukan`);
        }
        return user;
    }

    // menetapkan role kepada user
    async assignRole(userId: string, roleId: string) {
        await this.findOne(userId); // 404 jika user tidak ada

        const role = await this.roleRepository.findOneBy({ id: roleId });
        if (!role) {
            throw new NotFoundException(`Role ${roleId} tidak ditemukan`);
        }

        const exist = await this.userRoleRepository.findOneBy({ user_id: userId, role_id: roleId });
        if (exist) {
            throw new ConflictException('Role sudah ditetapkan pada user ini');
        }

        await this.userRoleRepository.save(
            this.userRoleRepository.create({ user_id: userId, role_id: roleId }),
        );

        return { message: 'Role berhasil ditetapkan ke user', user_id: userId, role_id: roleId };
    }
}