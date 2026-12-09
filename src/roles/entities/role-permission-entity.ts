import { Entity, PrimaryColumn } from 'typeorm';

@Entity('roles_permissions')
export class RolePermission {
    @PrimaryColumn('uuid')
    role_id: string;

    @PrimaryColumn('uuid')
    permission_id: string;
}