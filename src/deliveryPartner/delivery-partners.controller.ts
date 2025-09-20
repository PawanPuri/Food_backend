import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { DeliveryPartnersService } from './delivery-partners.service';
import { JwtAuthGuard } from 'src/auth/common/guard/jwt-auth.guard';

@Controller('delivery-partners')
@UseGuards(JwtAuthGuard) 
export class DeliveryPartnersController {
  constructor(private readonly deliveryPartnersService: DeliveryPartnersService) {}

  @Post()
  create(@Body() data: any) {
    return this.deliveryPartnersService.create(data);
  }

  @Get()
  findAll() {
    return this.deliveryPartnersService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.deliveryPartnersService.findById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.deliveryPartnersService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.deliveryPartnersService.delete(id);
  }
}
