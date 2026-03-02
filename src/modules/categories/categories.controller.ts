import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { CategoriesService } from './categories.service';
import { CreateCategoriesDto } from './dto/create.categories.dto';

@ApiTags('Categories')
@ApiBearerAuth()
@Controller('categories')
export class CategoriesController {
    constructor(private categoriesService: CategoriesService) {}

    @ApiOperation({ summary: 'Hamma kategoriyalar' })
    @Get()
    async getAll() {
        return this.categoriesService.getAll();
    }

    @ApiOperation({ summary: '1 kategoriya' })
    @Get(':id')
    async getOne(@Param('id', ParseIntPipe) id: number) {
        return this.categoriesService.getOne(id);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Kategoriya create qilish` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Post()
    async create(@Body() payload: CreateCategoriesDto) {
        return this.categoriesService.create(payload);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Update` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Put(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: CreateCategoriesDto
    ) {
        return this.categoriesService.update(id, payload);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} -  Delete kategory` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number) {
        return this.categoriesService.delete(id);
    }
}