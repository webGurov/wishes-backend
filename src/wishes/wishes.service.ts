import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWishDto } from './dto/create-wishes.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateWishDto } from './dto/update-wish.dto';

@Injectable()
export class WishesService {
  constructor(private readonly prisma: PrismaService) { }

  // Добавить новое желание
  async create(userId: number, dto: CreateWishDto) {
    return this.prisma.wish.create({
      data: { ...dto, userId },
    });
  }

  // Получить весь список желаний
  async findAll(userId: number) {
    return this.prisma.wish.findMany({
      where: { userId },
    });
  }

  // Получить одно желание по id
  async findOne(id: number) {
    const wish = await this.prisma.wish.findUnique({ // Поиск желания по id
      where: { id }
    });
    if (!wish) throw new NotFoundException(`Желание c id ${id} не найдено`); // Выдать ошибку если нету желания с таким id 
    return wish;
  }

  // Обновить запись
  async update(id: number, dto: UpdateWishDto) {
    const wish = await this.prisma.wish.findUnique({ where: { id } }); // Поиск желания по id
    if (!wish) throw new NotFoundException(`Желание c id ${id} не найдено`); // Выдать ошибку если нету желания с таким id 
    return this.prisma.wish.update({
      where: { id },
      data: dto,
    })
  }

  // Удалить желание
  async delete(id: number) {
    const wish = await this.prisma.wish.findUnique({ where: { id } }); // Поиск желания по id
    if (!wish) throw new NotFoundException(`Желание c id ${id} не найдено`); // Выдать ошибку если нету желания с таким id 
    return this.prisma.wish.delete({ where: { id } });
  }
}
