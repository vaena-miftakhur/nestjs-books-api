import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'dotenv';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { Customers } from './customers/entities/customers-entity.js';
import { Customer_addresses } from './customer_addresses/entities/customer-addresses-entity.js';
import { Categories } from './categories/entities/categories-entity.js';
import { Publishers } from './publishers/entities/publishers-entity.js';
import { Books } from './books/entities/books-entity.js';
import { Authors } from './authors/entities/authors-entity.js';
import { Book_authors } from './book_authors/entities/book-authors-entitiy.js';
import { Orders } from './orders/entities/orders-entity.js';
import { Order_items } from './order_items/entities/order_items-entity.js';
import { Payments } from './payments/entities/payments-entity.js';
import { Shipments } from './shipments/entities/shipments-entity.js';
import { Role } from './roles/entities/role-entity.js';
import { UserRole } from './roles/entities/user-role.entity.js';
import { Permission } from './permissions/entities/permission.entity.js';
import { RolePermission } from './permissions/entities/role-permission.entity.js';

import { AuthorsModule } from './authors/authors.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { BooksModule } from './books/books.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { ShipmentsModule } from './shipments/shipments.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { OrderItemsModule } from './order_items/order_items.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { BookAuthorsModule } from './book_authors/book_authors.module.js';
import { PublishersModule } from './publishers/publishers.module.js';
import { CustomerAddressesModule } from './customer_addresses/customer_addresses.module.js';
import { RolesModule } from './roles/roles.module.js';
import { PermissionsModule } from './permissions/permissions.module.js';
// import module lain milikmu tetap dipertahankan di sini

// membaca file .env
config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [
        Customers,
        Customer_addresses,
        Categories,
        Publishers,
        Books,
        Authors,
        Book_authors,
        Orders,
        Order_items,
        Payments,
        Shipments,
        Role,
        UserRole,
        Permission,
        RolePermission,
      ],
      synchronize: false,
    }),
    AuthorsModule,
    CategoriesModule,
    BooksModule,
    CustomersModule,
    CustomerAddressesModule,
    PublishersModule,
    BookAuthorsModule,
    OrdersModule,
    OrderItemsModule,
    PaymentsModule,
    ShipmentsModule,
    RolesModule,
    PermissionsModule,
    // module lain milikmu tetap dipertahankan di sini
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}