import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Menu, MenuDocument } from './schema/menu.schema';
import { Restaurant, RestaurantDocument } from 'src/restaurants/schema/restaurant.schema';

@Injectable()
export class MenuService {
  constructor(
    @InjectModel(Menu.name) private menuModel: Model<MenuDocument>,
    @InjectModel(Restaurant.name) private restaurantModel: Model<RestaurantDocument>,
  ) {}

  async create(menuData: Partial<Menu>): Promise<Menu> {
    // Ensure restaurant exists before adding menu
    const restaurant = await this.restaurantModel.findById(menuData.restaurantId);
    if (!restaurant) throw new NotFoundException('Restaurant not found');

    const menu = new this.menuModel(menuData);
    return menu.save();
  }

  async findAllByRestaurant(restaurantId: string): Promise<Menu[]> {
    return this.menuModel.find({ restaurantId: new Types.ObjectId(restaurantId) }).exec();
  }

  async findOne(restaurantId: string): Promise<Menu[]> {
    const menu = await this.menuModel.find({ restaurantId }).exec();
    if (!menu) {
      throw new NotFoundException('Menu not found');
    }
    return menu;
  }

  async update(id: string, updateData: Partial<Menu>): Promise<Menu> {
    const updatedMenu = await this.menuModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    if (!updatedMenu) {
      throw new NotFoundException('Menu not found');
    }
    return updatedMenu;
  }

  async remove(id: string): Promise<Menu> {
    const deletedMenu = await this.menuModel.findByIdAndDelete(id).exec();
    if (!deletedMenu) {
      throw new NotFoundException('Menu not found');
    }
    return deletedMenu;
  }
}
