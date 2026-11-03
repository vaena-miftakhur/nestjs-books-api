import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'customers'})
export class Customers{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type:'varchar', length:150})
    name: string;
    
    @Column({type:'varchar', length:150})
    email: string;

    @Column({type:'varchar', length:20})
    phone: string;

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;
    
    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;
    
    @DeleteDateColumn({name:'deleted_at', nullable: true})
    deletedAt: Date;
}