import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateMovieDto } from './dto/create.movies.dto';
import { ForbiddenException } from '@nestjs/common';
@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) { }


  async getMovieById(movieId: number, userId: number) {
    const movie = await this.prisma.movies.findUnique({
        where: { id: movieId },
        include: {
            files: true,
            categories: { include: { category: true } }
        }
    });

    if (!movie) throw new NotFoundException("Kino topilmadi");

    if (movie.subscription_type === 'premium') {
        const activeSubscription = await this.prisma.user_subscriptions.findFirst({
            where: {
                user_id: userId,
                status: 'active'
            }
        });

        if (!activeSubscription) {
            throw new ForbiddenException("Bu kinoni ko'rish uchun Premium obuna kerak");
        }
    }

    return { success: true, data: movie };
}
  async getAllMovie() {
    const existMovie = await this.prisma.movies.findMany({
      select: {
        id:true,
        title: true,
        slug: true,
        description: true,
        release_year: true,
        duration_minutes: true,
        poster_url: true,
        rating: true,
        subscription_type: true,
        view_count: true,
        created_by: true,
        created_at: true
      }
    });


    if(!existMovie){
      throw new NotFoundException()
    }

    
    return {
      succes: true,
      message: 'Movie successfully get 😊😊',
      data: existMovie
    }

  }
  async getOneMovie(id: number) {
    const existMovie = await this.prisma.movies.findUnique({
      where: { id: id },
      select: {
        title: true,
        slug: true,
        description: true,
        release_year: true,
        duration_minutes: true,
        poster_url: true,
        rating: true,
        subscription_type: true,
        view_count: true,
        created_by: true,
        created_at: true
      }
    });

    if (!existMovie) {
      throw new NotFoundException()
    }

    return {
      succes: true,
      message: "One user found 😍",
      data: existMovie
    }
  }
async createMovie(adminId: number, body: CreateMovieDto, filename?: string) {

    const existingMovie = await this.prisma.movies.findUnique({
        where: { slug: body.slug }
    });
    if (existingMovie) {
        throw new ConflictException('Bu slug bilan kino allaqachon mavjud ❌');
    }

    let categoryIds: number[] = [];
    if (body.category_ids) {
        categoryIds = body.category_ids.split(',').map(Number);
    }

    const newMovie = await this.prisma.movies.create({
        data: {
            title: body.title,
            slug: body.slug,
            description: body.description ?? null,
            release_year: Number(body.release_year),
            duration_minutes: Number(body.duration_minutes),
            subscription_type: body.subscription_type,
            poster_url: filename ? `/uploads/${filename}` : null,
            created_by: adminId,
            ...(categoryIds.length > 0 && {
                categories: {
                    create: categoryIds.map(id => ({
                        category: { connect: { id } }
                    }))
                }
            })
        },
        include: {
            categories: {
                include: {
                    category: true
                }
            }
        }
    });

    return {
        success: true,
        message: 'Kino  yaratildi ✅',
        data: {
            id: newMovie.id,
            title: newMovie.title,
            slug: newMovie.slug,
            description: newMovie.description,
            release_year: newMovie.release_year,
            duration_minutes: newMovie.duration_minutes,
            subscription_type: newMovie.subscription_type,
            poster_url: newMovie.poster_url,
            categories: newMovie.categories.map(mc => ({
                id: mc.category.id,
                name: mc.category.name
            })),
            created_at: newMovie.created_at
        }
    };
}

async updateMovie(movieId: number, body: CreateMovieDto, filename?: string) {

    const existingMovie = await this.prisma.movies.findUnique({
        where: { id: movieId }
    });
    if (!existingMovie) {
        throw new NotFoundException('Kino topilmad');
    }

    if (body.slug && body.slug !== existingMovie.slug) {
        const slugExists = await this.prisma.movies.findUnique({
            where: { slug: body.slug }
        });
        if (slugExists) {
            throw new ConflictException();
        }
    }

    const updatedMovie = await this.prisma.movies.update({
        where: { id: movieId },
        data: {
            title: body.title,
            slug: body.slug,
            description: body.description ?? null,
            release_year: Number(body.release_year),
            duration_minutes: Number(body.duration_minutes),
            subscription_type: body.subscription_type,
            poster_url: filename ? `/uploads/${filename}` : undefined,
        }
    });

    return {
        success: true,
        message: 'Kino yangilandi ✅',
        data: {
            id: updatedMovie.id,
            title: updatedMovie.title,
            slug: updatedMovie.slug,
            description: updatedMovie.description,
            release_year: updatedMovie.release_year,
            duration_minutes: updatedMovie.duration_minutes,
            subscription_type: updatedMovie.subscription_type,
            poster_url: updatedMovie.poster_url,
            created_at: updatedMovie.created_at
        }
    };
}




     async deleteMovie(id: number) {
    const existMovie = await this.prisma.movies.findUnique({
        where: { id }
    });

    if (!existMovie) {
        throw new NotFoundException('Kino topilmadi ❌');
    }

    await this.prisma.movie_files.deleteMany({
        where: { movie_id: id }
    });

    await this.prisma.movie_categories.deleteMany({
        where: { movie_id: id }
    });

    await this.prisma.favorites.deleteMany({
        where: { movie_id: id }
    });

    await this.prisma.reviews.deleteMany({
        where: { movie_id: id }
    });

    await this.prisma.watch_history.deleteMany({
        where: { movie_id: id }
    });

    await this.prisma.movies.delete({
        where: { id }
    });

    return {
        success: true,
        message: 'Kino muvaffaqiyatli ochirildi ✅'
    };
}
}