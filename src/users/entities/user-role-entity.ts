import { Entity, PrimaryColumn } from 'typeorm';

@Entity('users_roles')
export class UserRole {
    @PrimaryColumn('uuid')
    user_id: string;

    @PrimaryColumn('uuid')
    role_id: string;
}