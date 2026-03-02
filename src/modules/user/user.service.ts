import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateUserDto } from './dto/create.user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getAllUser() {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        avatar_url: true,
        created_at: true,
        updated_at: true
      }
    });

    return {
      success: true,
      message: "Barcha userlar olindi ✅",
      data: users
    };
  }

  async getOneUser(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        avatar_url: true,
        created_at: true,
        updated_at: true
      }
    });

    if (!user) {
      throw new NotFoundException("User topilmadi");
    }

    return {
      success: true,
      message: "User topildi ✅",
      data: user
    };
  }

  async updateUser(id: number, payload: CreateUserDto, avatarUrl?: string) {
    const existUser = await this.prisma.user.findUnique({
      where: { id }
    });

    if (!existUser) {
      throw new NotFoundException("User topilmadi");
    }
      const user = await this.prisma.user.findFirst({
        where: {
          OR: [
            { email: payload.email },
            { username: payload.username }
          ]
        }
      });

      if (user) {
        throw new ConflictException("Email yoki Username band");
      }
    

    const updatedUser = await this.prisma.user.update({
    where: { id },
    data: {
      username: payload.username,
      email: payload.email,
      role: payload.role,
      password_hash: payload.password_hash,
      avatar_url: avatarUrl || existUser.avatar_url 
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      avatar_url: true,
      updated_at: true
    }
  });

    return {
      success: true,
      message: "User yangilandi ✅",
      data: updatedUser
    };
  }

  async deleteUser(id: number) {
    const existUser = await this.prisma.user.findUnique({
      where: { id }
    });

    if (!existUser) {
      throw new NotFoundException("User topilmadi");
    }

    await this.prisma.user.delete({
      where: { id }
    });

    return {
      success: true,
      message: "User ochirildi ✅"
    };
  }
}