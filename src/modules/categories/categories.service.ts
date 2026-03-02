import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCategoriesDto } from './dto/create.categories.dto';

@Injectable()
export class CategoriesService {
    constructor(private prisma: PrismaService) {}
async getAll() {
    const categories = await this.prisma.categories.findMany({
        select: {
            id: true,
            name: true,
            slug: true,
            description: true
        }
    });

    return {
        success: true,
        data: categories
    };
}

async getOne(id: number) {
    const category = await this.prisma.categories.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            slug: true,
            description: true
        }
    });

    if (!category) {
        throw new NotFoundException('Kategoriya topilmadi ❌');
    }

    return {
        success: true,
        data: category
    };
}
    async create(payload: CreateCategoriesDto) {
        const existing = await this.prisma.categories.findUnique({
            where: { slug: payload.slug }
        });
        if (existing) {
            throw new ConflictException('Bu slug bilan kategoriya allaqachon mavjud ❌');
        }

        const category = await this.prisma.categories.create({
            data: {
                name: payload.name,
                slug: payload.slug,
                description: payload.description ?? null
            }
        });

        return {
            success: true,
            message: 'Kategoriya  yaratildi ✅',
            data: {
                id: category.id,
                name: category.name,
                slug: category.slug,
                description: category.description
            }
        };
    }

    async update(id: number, payload: CreateCategoriesDto) {
        const existing = await this.prisma.categories.findUnique({
            where: { id }
        });
        if (!existing) {
            throw new NotFoundException('Kategoriya topilmadi ❌');
        }

        if (payload.slug && payload.slug !== existing.slug) {
            const slugExists = await this.prisma.categories.findUnique({
                where: { slug: payload.slug }
            });
            if (slugExists) {
                throw new ConflictException('Bu slug allaqachon band ❌');
            }
        }

        const updated = await this.prisma.categories.update({
            where: { id },
            data: {
                name: payload.name,
                slug: payload.slug,
                description: payload.description
            }
        });

        return {
            success: true,
            message: 'Kategoriya  yangilandi ✅',
            data: {
                id: updated.id,
                name: updated.name,
                slug: updated.slug,
                description: updated.description
            }
        };
    }

    async delete(id: number) {
        const existing = await this.prisma.categories.findUnique({
            where: { id }
        });
        if (!existing) {
            throw new NotFoundException('Not found ❌');
        }

        await this.prisma.categories.delete({
            where: { id }
        });

        return {
            success: true,
            message: 'Kategoriya ochirildi ✅'
        };
    }
}