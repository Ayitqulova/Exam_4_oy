import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { CreateMovieCategoryDto } from './dto/create.moviescotogories.dto';
import { MovieCategoriesService } from './movies_categories.service';

@ApiTags('Movie-Categories')
@ApiBearerAuth()
@Controller('movie-categories')
export class MovieCategoriesController {
    constructor(private movieCategoriesService: MovieCategoriesService) {}

    @ApiOperation({ summary: 'Filmning kategoriyalarini olish' })
    @Get(':movie_id')
    async getByMovie(@Param('movie_id', ParseIntPipe) movieId: number) {
        return this.movieCategoriesService.getByMovie(movieId);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Filmga kategoriya qo'shish` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Post()
    async add(@Body() dto: CreateMovieCategoryDto) {
        return this.movieCategoriesService.add(dto);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Filmdan kategoriya o'chirish` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Delete(':movie_id/:category_id')
    async remove(
        @Param('movie_id', ParseIntPipe) movieId: number,
        @Param('category_id', ParseIntPipe) categoryId: number
    ) {
        return this.movieCategoriesService.remove(movieId, categoryId);
    }
}