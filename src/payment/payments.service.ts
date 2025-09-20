import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment, PaymentDocument } from './schema/payments.schema';

@Injectable()
export class PaymentsService {
  constructor(@InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>) {}

  async create(paymentData: Partial<Payment>): Promise<Payment> {
    const payment = new this.paymentModel(paymentData);
    return payment.save();
  }

  async findAll(): Promise<Payment[]> {
    return this.paymentModel.find().populate('orderId userId').exec();
  }

  async findById(id: string): Promise<Payment | null> {
    return this.paymentModel.findById(id).populate('orderId userId').exec();
  }

  async updateStatus(id: string, status: string): Promise<Payment | null> {
    return this.paymentModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}
