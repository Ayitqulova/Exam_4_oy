import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { VideoQuality } from '@prisma/client';

@Injectable()
export class MovieFilesService {
    constructor(private prisma: PrismaService) {}

    async getByMovie(movieId: number) {
        const movie = await this.prisma.movies.findUnique({
            where: { id: movieId }
        });
        if (!movie) {
            throw new NotFoundException('Kino topilmadi ❌');
        }

        const files = await this.prisma.movie_files.findMany({
            where: { movie_id: movieId },
            select: {
                id: true,
                file_url: true,
                quality: true,
                language: true
            }
        });

        return {
            success: true,
            data: {
                movie_id: movieId,
                movie_title: movie.title,
                files
            }
        };
    }
async getAll(userId: number) {
    const activeSubscription = await this.prisma.user_subscriptions.findFirst({
        where: {
            user_id: userId,
            status: 'active'
        }
    });

    const files = await this.prisma.movie_files.findMany({
        include: {
            movie: {
                select: {
                    title: true,
                    slug: true,
                    poster_url: true,
                    subscription_type: true
                }
            }
        }
    });

    const filtered = activeSubscription
        ? files
        : files.filter(f => f.movie.subscription_type === 'free');

    return { success: true, data: filtered };
}
    async upload(movieId: number, body: { quality: string; language: string }, filename: string) {
        const movie = await this.prisma.movies.findUnique({
            where: { id: movieId }
        });
        if (!movie) {
            throw new NotFoundException('Kino topilmadi ❌');
        }

        const newFile = await this.prisma.movie_files.create({
            data: {
                movie_id: movieId,
                file_url: `/uploads/${filename}`,
                quality: body.quality as VideoQuality,
                language: body.language ?? 'uz'
            }
        });

        return {
            success: true,
            message: 'Fayl muvaffaqiyatli yuklandi ✅',
            data: {
                id: newFile.id,
                movie_id: newFile.movie_id,
                movie_title: movie.title,
                file_url: newFile.file_url,
                quality: newFile.quality,
                language: newFile.language
            }
        };
    }

    async delete(id: number) {
        const existing = await this.prisma.movie_files.findUnique({
            where: { id }
        });
        if (!existing) {
            throw new NotFoundException('Fayl topilmadi ❌');
        }

        await this.prisma.movie_files.delete({
            where: { id }
        });

        return {
            success: true,
            message: 'Fayl muvaffaqiyatli o\'chirildi ✅'
        };
    }
}