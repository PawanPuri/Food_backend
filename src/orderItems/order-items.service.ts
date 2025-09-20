import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderItem, OrderItemDocument } from './schema/order-item.schema';

@Injectable()
export class OrderItemsService {
  constructor(
    @InjectModel(OrderItem.name) private orderItemModel: Model<OrderItemDocument>,
  ) {}

  async create(orderItemData: Partial<OrderItem>): Promise<OrderItem> {
    const orderItem = new this.orderItemModel(orderItemData);
    return orderItem.save();
  }

  async findAll(): Promise<OrderItem[]> {
    return this.orderItemModel
      .find()
      .populate('orderId')
      .populate('menuItemId')
      .exec();
  }

  async findById(id: string): Promise<OrderItem> {
    const orderItem = await this.orderItemModel
      .findById(id)
      .populate('orderId')
      .populate('menuItemId')
      .exec();
    if (!orderItem) throw new NotFoundException('Order Item not found');
    return orderItem;
  }

  async update(id: string, updateData: Partial<OrderItem>): Promise<OrderItem> {
    const updatedOrderItem = await this.orderItemModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
    if (!updatedOrderItem) throw new NotFoundException('Order Item not found');
    return updatedOrderItem;
  }

  async delete(id: string): Promise<OrderItem> {
    const deletedOrderItem = await this.orderItemModel
      .findByIdAndDelete(id)
      .exec();
    if (!deletedOrderItem) throw new NotFoundException('Order Item not found');
    return deletedOrderItem;
  }
}
