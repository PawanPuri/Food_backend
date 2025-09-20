import { IsEnum, IsMongoId, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateOrderDto {
  @IsMongoId()
  @IsNotEmpty()
  userId: string;

  @IsMongoId()
  @IsNotEmpty()
  restaurantId: string;

  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @IsEnum(['pending','confirmed','preparing','out_for_delivery','delivered','cancelled'])
  status: string;
}
