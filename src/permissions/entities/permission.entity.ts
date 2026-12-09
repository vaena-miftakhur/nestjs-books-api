import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('permission')
export class Permission{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    //name
    @Column({ length: 65 }) 
    name: string;

    //description
    @Column({ nullable: true })
    description: string;

    //created_at
    @CreateDateColumn({name:'created_at'})
    createdAt: Date;

    //updated_at
    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;

    //deleted_at
    @Column({ nullable: true })
    deleted_at: Date;
}