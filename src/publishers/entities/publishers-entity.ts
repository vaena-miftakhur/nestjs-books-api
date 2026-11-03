import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"

@Entity ({name : 'publishers'})
export class Publishers{
    @PrimaryGeneratedColumn ('uuid')
    id : string;

    @Column ({type : 'varchar', length:150})
    name : string;

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;
                
    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;

}