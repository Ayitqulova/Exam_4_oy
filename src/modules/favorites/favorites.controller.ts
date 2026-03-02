import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CreateFavoriteDto } from './dto/create.favorite.dto';

@ApiBearerAuth()
@Controller('favorites')
export class FavoritesController {
    constructor(private favoriteService: FavoritesService) {}

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get('all')
    getFavoriteAll() {
        return this.favoriteService.getFavoriteAll();
    }

    @ApiOperation({ summary: `${Role.USER}` })
    @UseGuards(AuthGuard)
    @Get('my')
    getMyFavorites(@Req() req: any) {
        return this.favoriteService.getMyFavorites(req.user.id);
    }

    @ApiOperation({ summary: `${Role.USER}` })
    @UseGuards(AuthGuard)
    @Post()
    createFavorite(
        @Req() req: any,
        @Body() payload: CreateFavoriteDto
    ) {
        return this.favoriteService.createFavorite(req.user.id, payload);
    }

    @ApiOperation({ summary: `${Role.USER}` })
    @UseGuards(AuthGuard)
    @Delete(':movie_id')
    deleteFavorite(
        @Req() req: any,
        @Param('movie_id', ParseIntPipe) movie_id: number
    ) {
        return this.favoriteService.deleteFavorite(movie_id, req.user.id);
    }
}