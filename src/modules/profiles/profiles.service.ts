import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { UpdateProfileDto } from './dto/profiles.dto';

@Injectable()
export class ProfilesService {
    constructor(private prisma: PrismaService) {}

    async updateProfile(id: number, payload: UpdateProfileDto, filename?: string) {
        // 1. Avval foydalanuvchi borligini tekshiramiz
        const existUser = await this.prisma.user.findUnique({
            where: { id: id },
            include: { profile: true }
        });

        if (!existUser) {
            throw new NotFoundException("Foydalanuvchi topilmadi");
        }

        // 2. User (avatar) va Profil ma'lumotlarini yangilaymiz
        const updatedUser = await this.prisma.user.update({
            where: { id: id },
            data: {
                avatar_url: filename ?? existUser.avatar_url,
                profile: {
                    update: {
                        full_name: payload.full_name,
                        phone: payload.phone,
                        country: payload.country
                    }
                }
            },
            include: { profile: true }
        });

        const p = updatedUser.profile;

        // 3. Siz so'ragan Response strukturasi
        return {
            success: true,
            message: "Profil muvaffaqiyatli yangilandi",
          
        };
    }
}