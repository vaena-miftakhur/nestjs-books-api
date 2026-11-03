import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm"
import { Orders } from "../../orders/entities/orders-entity.js";

@Entity({ name:'shipments' })
export class Shipments {
    //uuid
    @PrimaryGeneratedColumn('uuid')
    id: string;

    //foreign key ke orders
    @Column({ type: 'uuid', unique: true })
    order_id: string;
    
    //courir
    @Column({type:'varchar', length:100})
    courier: string;

    //tracking number nullable
    @Column({type:'varchar', length:100, nullable:true})
    tracking_number: string;

    //status
    @Column({type:'varchar', length:30})
    status: string;

    //shipped_at timestamp, nullable
    @Column({type:'timestamp', nullable:true})
    shipped_at: Date;

    //delivered_at timestamp, nullable
    @Column({type:'timestamp', nullable:true})
    delivered_at: Date;

    @OneToOne(() => Orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Orders;
}