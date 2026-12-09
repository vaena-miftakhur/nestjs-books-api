import { config } from "dotenv";
import { DataSource } from "typeorm";
import { Authors } from "../authors/entities/authors-entity.js";
import { Book_authors } from "../book_authors/entities/book-authors-entitiy.js";
import { Books } from "../books/entities/books-entity.js";
import { Categories } from "../categories/entities/categories-entity.js";
import { Customers } from "../customers/entities/customers-entity.js";
import { Customer_addresses } from "../customer_addresses/entities/customer-addresses-entity.js";
import { Order_items } from "../order_items/entities/order_items-entity.js";
import { Orders } from "../orders/entities/orders-entity.js";
import { Payments } from "../payments/entities/payments-entity.js";
import { Permission } from "../permissions/entities/permission.entity.js";
import { RolePermission } from "../permissions/entities/role-permission.entity.js";
import { Publishers } from "../publishers/entities/publishers-entity.js";
import { Role } from "../roles/entities/role-entity.js";
import { UserRole } from "../roles/entities/user-role.entity.js";
import { Shipments } from "../shipments/entities/shipments-entity.js";

config();
export default new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USERNAME || "",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE || "",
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
  migrations: ["dist/migrations/*.js"],
  synchronize: false,
});