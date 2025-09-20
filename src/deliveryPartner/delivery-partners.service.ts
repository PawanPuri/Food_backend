import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeliveryPartner, DeliveryPartnerDocument } from './schema/delivery-partner.schema';

@Injectable()
export class DeliveryPartnersService {
  constructor(
    @InjectModel(DeliveryPartner.name)
    private deliveryPartnerModel: Model<DeliveryPartnerDocument>,
  ) {}

  async create(data: Partial<DeliveryPartner>): Promise<DeliveryPartner> {
    const partner = new this.deliveryPartnerModel(data);
    return partner.save();
  }

  async findAll(): Promise<DeliveryPartner[]> {
    return this.deliveryPartnerModel.find().exec();
  }

  async findById(id: string): Promise<DeliveryPartner> {
    const partner = await this.deliveryPartnerModel.findById(id).exec();
    if (!partner) throw new NotFoundException(`Delivery partner with ID ${id} not found`);
    return partner;
  }

  async update(id: string, data: Partial<DeliveryPartner>): Promise<DeliveryPartner> {
    const updated = await this.deliveryPartnerModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    if (!updated) throw new NotFoundException(`Delivery partner with ID ${id} not found`);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const result = await this.deliveryPartnerModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException(`Delivery partner with ID ${id} not found`);
  }
}
