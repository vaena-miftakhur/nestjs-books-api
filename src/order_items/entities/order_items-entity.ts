import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Books } from "../../books/entities/books-entity.js";
import { Orders } from "../../orders/entities/orders-entity.js";

@Entity({name:'order_items'})
export class Order_items {
    //uuid
    @PrimaryGeneratedColumn('uuid')
    id: string;

    //foreign key ke orders
    @Column({ type: 'uuid' })
    order_id: string;

    //foreign key ke books
    @Column({ type: 'uuid' })
    book_id: string;
    
    @Column({type:'int'})
    quantity: number;

    @Column({type:'decimal', precision:12, scale:2})
    price: number;

    @Column({type:'decimal', precision:12, scale:2})
    subtotal: number;

    @ManyToOne(() => Orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Orders;

    @ManyToOne(() => Books)
    @JoinColumn({ name: 'book_id' })
    book: Books;
        
}