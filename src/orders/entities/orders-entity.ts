import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Customers } from "../../customers/entities/customers-entity.js";

@Entity({ name: 'orders' })
export class Orders {
    //uuid
    @PrimaryGeneratedColumn('uuid')
    id: string;

    //foreign key ke customer
    @Column({ type: 'uuid' })
    customer_id: string;
    
    @Column({type:'varchar', length:50})
    order_number: string;

    @Column({type:'varchar', length:30})
    status: string;

    @Column({type:'decimal', precision:12, scale:2})
    total_amount: number;

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;
            
    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;

    @ManyToOne(() => Customers)
    @JoinColumn({ name: 'customer_id' })
    customer: Customers;    
}