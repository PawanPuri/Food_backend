import { Body, Controller, Get, NotFoundException, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Payment } from './schema/payments.schema';
import { JwtAuthGuard } from 'src/auth/common/guard/jwt-auth.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  async create(@Body() paymentData: Partial<Payment>): Promise<Payment> {
    return this.paymentsService.create(paymentData);
  }

  @Get()
  async findAll(): Promise<Payment[]> {
    return this.paymentsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Payment> {
    const payment = await this.paymentsService.findById(id);
    if (!payment) {
      throw new NotFoundException(`Payment with id ${id} not found`);
    }
    return payment;
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: string): Promise<Payment> {
    const payment = await this.paymentsService.updateStatus(id, status);
    if (!payment) {
      throw new NotFoundException(`Payment with id ${id} not found`);
    }
    return payment;
  }
}
