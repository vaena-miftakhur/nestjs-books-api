import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateOrdersDto } from './dto/create-orders.dto.js';
import { Orders } from './entities/orders-entity.js';
import { Books } from '../books/entities/books-entity.js';
import { Order_items } from '../order_items/entities/order_items-entity.js';

@Injectable()
export class OrdersService {
    constructor(
        private readonly dataSource: DataSource,
    ) {}

    //fungsi untuk menambahkan order baru
    async create(orderData : CreateOrdersDto){
        return this.dataSource.transaction(
            async (manager) => {
                //buat order baru
                const order = manager.create(Orders,{
                    customer_id: orderData.customer_id,
                    orderNumber: orderData.order_number,
                    shippingRecipientName: orderData.shippingRecipientName,
                    shippingPhone: orderData.shippingPhone,
                    shippingAddress: orderData.shippingAddress,
                    shippingCity: orderData.shippingCity,
                    shippingPostalCode: orderData.shippingPostalCode,
                });

                //simpan order
                const saveOrder = await manager.save(order);

                //membuat order detail untuk setiam item
                for(const item of orderData.items){
                    //cek dulu apakah buku ada di database
                    const book = await manager.findOne(Books, {
                        where: { id: item.book_id },
                    });

                    //jika buku tidak ditemukan, lempar error
                    if(!book){
                        throw new Error(`Buku dengan ID ${item.book_id} tidak ditemukan`);
                    }

                    //periksa apakah stok buku cukup
                    if(book.stock < item.quantity){
                        throw new Error(`Not enough stock for book with id ${item.book_id}`);
                    }

                    //jika stok cukup, maka kurangi stok buku
                    book.stock -= item.quantity;
                    const bookStock = await manager.save(book);

                    //buat order detail baru
                    const orderDetail = manager.create(Order_items, {
                        order_id: saveOrder.id,
                        book_id: item.book_id,
                        quantity: item.quantity,
                        price: item.price,
                        subtotal: item.price * item.quantity,
                    });
                    
                    //simpan order detail
                    const saveOrderDetail = await manager.save(orderDetail);
                }

                return saveOrder;
             }

        );
    }
}