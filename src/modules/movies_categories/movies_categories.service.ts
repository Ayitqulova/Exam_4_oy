import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateMovieCategoryDto } from './dto/create.moviescotogories.dto';

@Injectable()
export class MovieCategoriesService {
    constructor(private prisma: PrismaService) {}

    async getByMovie(movieId: number) {
        const movie = await this.prisma.movies.findUnique({
            where: { id: movieId }
        });
        if (!movie) {
            throw new NotFoundException('Kino topilmadi ❌');
        }

        const categories = await this.prisma.movie_categories.findMany({
            where: { movie_id: movieId },
            include: {
                category: {
                    select: {
                        id: true,
                        name: true,
                        slug: true
                    }
                }
            }
        });

        return {
            success: true,
            data: {
                movie_id: movieId,
                movie_title: movie.title,
                categories: categories.map(mc => mc.category)
            }
        };
    }

    async add(dto: CreateMovieCategoryDto) {
        const movie = await this.prisma.movies.findUnique({
            where: { id: dto.movie_id }
        });
        if (!movie) {
            throw new NotFoundException('Kino topilmadi ❌');
        }

        const category = await this.prisma.categories.findUnique({
            where: { id: dto.category_id }
        });
        if (!category) {
            throw new NotFoundException('Kategoriya topilmadi ❌');
        }

        const existing = await this.prisma.movie_categories.findFirst({
            where: {
                movie_id: dto.movie_id,
                category_id: dto.category_id
            }
        });
        if (existing) {
            throw new ConflictException('Bu kategoriya filmga allaqachon qo\'shilgan ❌');
        }

        const movieCategory = await this.prisma.movie_categories.create({
            data: {
                movie_id: dto.movie_id,
                category_id: dto.category_id
            }
        });

        return {
            success: true,
            message: 'Kategoriya filmga muvaffaqiyatli qo\'shildi ✅',
            data: {
                id: movieCategory.id,
                movie_id: movieCategory.movie_id,
                movie_title: movie.title,
                category_id: movieCategory.category_id,
                category_name: category.name
            }
        };
    }

    async remove(movieId: number, categoryId: number) {
        const existing = await this.prisma.movie_categories.findFirst({
            where: {
                movie_id: movieId,
                category_id: categoryId
            }
        });
        if (!existing) {
            throw new NotFoundException('Bu bog\'liqlik topilmadi ❌');
        }

        await this.prisma.movie_categories.delete({
            where: { id: existing.id }
        });

        return {
            success: true,
            message: 'Kategoriya filmdan muvaffaqiyatli o\'chirildi ✅'
        };
    }
}