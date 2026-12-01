import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Customers } from "../../customers/entities/customers-entity.js";

@Entity({ name: 'orders' })
export class Orders {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    customer_id: string;

    @Column({ name: 'order_number', type: 'varchar', length: 50 })
    orderNumber: string;

    @Column({ type: 'varchar', length: 30, default: 'pending' })
    status: string;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    total_amount: number;

    @Column({ name: 'shipping_recipient_name', type: 'varchar', length: 150 })
    shippingRecipientName: string;

    @Column({ name: 'shipping_phone', type: 'varchar', length: 20 })
    shippingPhone: string;

    @Column({ name: 'shipping_address', type: 'text' })
    shippingAddress: string;

    @Column({ name: 'shipping_city', type: 'varchar', length: 100 })
    shippingCity: string;

    @Column({ name: 'shipping_postal_code', type: 'varchar', length: 10 })
    shippingPostalCode: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => Customers)
    @JoinColumn({ name: 'customer_id' })
    customer: Customers;
}