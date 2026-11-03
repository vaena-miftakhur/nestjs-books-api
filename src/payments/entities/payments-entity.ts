import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm"
import { Orders } from "../../orders/entities/orders-entity.js";

@Entity({ name: 'payments' })
export class Payments {
    //uuid
    @PrimaryGeneratedColumn('uuid')
    id: string;

    //foreign key ke orders
    @Column({ type: 'uuid', unique: true })
    order_id: string;

    @Column({ type: 'varchar', length: 50 })
    payment_method: string;

    @Column({type:'decimal', precision:12, scale:2})
    amount: number;

    @Column({type:'varchar', length:30})
    status: string;

    //waktu pembayaran berhasil timestamp, nulable
    @Column({type:'timestamp', nullable:true})
    paid_at: Date | null;
    
    @CreateDateColumn({name:'created_at'})
    createdAt: Date;

    @OneToOne(() => Orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Orders;
}