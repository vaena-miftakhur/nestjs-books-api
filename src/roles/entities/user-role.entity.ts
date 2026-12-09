import { Entity, PrimaryColumn } from 'typeorm';

@Entity('user_role')
export class UserRole {
    @PrimaryColumn('uuid')
    user_id: string;

    @PrimaryColumn('uuid')
    role_id: string;

}