import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"

@Entity ({name : 'categories'})
export class Categories {
    @PrimaryGeneratedColumn('uuid')
    id : string;

    @Column ({type:'varchar', length:100})
    name : string;
    //nama kategori harus unik

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;
            
    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;
}