import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { WishesService } from './wishes.service';
import { CreateWishDto } from './dto/create-wishes.dto';
import { AuthGuard } from '@nestjs/passport';
import { UpdateWishDto } from './dto/update-wish.dto';

@Controller('wishes')
@UseGuards(AuthGuard('jwt'))
export class wishesController {
  constructor(private readonly wishesService: WishesService) { }

  // Создать желание
  @Post()
  async create(@Req() req, @Body() dto: CreateWishDto) {
    return this.wishesService.create(req.user.userId, dto);
  }

  // Показать все желания
  @Get()
  async findAll(@Req() req) {
    return this.wishesService.findAll(req.user.userId);
  }

  // Найти одно желание
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.wishesService.findOne(parseInt(id));
  }

  // Изменить желание
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWishDto,) {
    return this.wishesService.update(id, dto);
  }

  // Удалить желание
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.wishesService.delete(id);
  }
}