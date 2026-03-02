// profile/profile.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { UpdateProfileDto } from './dto/profiles.dto';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async getMyProfile(userId: number) {
    const profile = await this.prisma.profiles.findFirst({
      where: { user_id: userId },
      include: {
        user: {
          select: {
            username: true,
            email: true,
            avatar_url: true,
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException("Profil topilmadi");
    }

    return {
      success: true,
      data: profile,
    };
  }

  async updateMyProfile(userId: number, payload: UpdateProfileDto) {
    const existProfile = await this.prisma.profiles.findFirst({
      where: { user_id: userId },
    });

    if (!existProfile) {
      throw new NotFoundException("Profil topilmadi");
    }

    const updatedProfile = await this.prisma.profiles.update({
      where: { id: existProfile.id },
      data: payload,
    });

    return {
      success: true,
      message: "Profil yangilandi ✅",
      data: updatedProfile,
    };
  }
}