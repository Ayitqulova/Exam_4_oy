import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateFavoriteDto } from './dto/create.favorite.dto';
@Injectable()
export class FavoritesService {
    constructor(private prisma: PrismaService) {}

    async getFavoriteAll() {
        const favorites = await this.prisma.favorites.findMany({
            include: {
                movie: {
                    select: {
                        title: true,
                        slug: true,
                        description: true,
                        release_year: true,
                        duration_minutes: true,
                        poster_url: true,
                        rating: true,
                        subscription_type: true
                    }
                }
            }
        });

        return { success: true, data: favorites };
    }

    async getMyFavorites(userId: number) {
        const favorites = await this.prisma.favorites.findMany({
            where: { user_id: userId },
            include: {
                movie: {
                    select: {
                        title: true,
                        slug: true,
                        poster_url: true,
                        rating: true,
                        subscription_type: true,
                        files: {
                            select: {
                                file_url: true,
                                quality: true,
                                language: true
                            }
                        }
                    }
                }
            }
        });

        return { success: true, data: favorites };
    }

    async createFavorite(userId: number, payload: CreateFavoriteDto) {
        const movie = await this.prisma.movies.findUnique({
            where: { id: payload.movie_id }
        });

        if (!movie) throw new NotFoundException("Kino topilmadi");

        const existMovie = await this.prisma.favorites.findFirst({
            where: { user_id: userId, movie_id: payload.movie_id }
        });

        if (existMovie) throw new ConflictException("Bu kino allaqachon sevimlilarda mavjud");

        const favorite = await this.prisma.favorites.create({
            data: {
                user_id: userId,
                movie_id: payload.movie_id
            },
            include: {
                movie: {
                    select: {
                        title: true,
                        slug: true,
                        poster_url: true,
                        rating: true,
                        subscription_type: true,
                        files: {
                            select: {
                                file_url: true,
                                quality: true,
                                language: true
                            }
                        }
                    }
                }
            }
        });

        return {
            success: true,
            message: "Kino sevimlilarga qo'shildi ✅",
            data: favorite
        };
    }

    async deleteFavorite(movie_id: number, userId: number) {
        const favorite = await this.prisma.favorites.findFirst({
            where: { movie_id, user_id: userId }
        });

        if (!favorite) throw new NotFoundException("Kino topilmadi");

        await this.prisma.favorites.delete({ where: { id: favorite.id } });

        return {
            success: true,
            message: " sevimlilardan ochirildi ✅"
        };
    }
}