import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { OrderItemsService } from './order-items.service';
import { OrderItem } from './schema/order-item.schema';
import { JwtAuthGuard } from 'src/auth/common/guard/jwt-auth.guard';

@Controller('order-items')
@UseGuards(JwtAuthGuard)
export class OrderItemsController {
  constructor(private readonly orderItemsService: OrderItemsService) {}

  @Post()
  async create(@Body() orderItemData: Partial<OrderItem>): Promise<OrderItem> {
    return this.orderItemsService.create(orderItemData);
  }

  @Get()
  async findAll(): Promise<OrderItem[]> {
    return this.orderItemsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<OrderItem> {
    return this.orderItemsService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateData: Partial<OrderItem>,
  ): Promise<OrderItem> {
    return this.orderItemsService.update(id, updateData);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<OrderItem> {
    return this.orderItemsService.delete(id);
  }
}
