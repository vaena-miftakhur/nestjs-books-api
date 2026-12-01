import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { CreateOrdersDto } from './dto/create-orders.dto.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() createOrdersDto: CreateOrdersDto) {
    return this.ordersService.create(createOrdersDto);
  }
}
