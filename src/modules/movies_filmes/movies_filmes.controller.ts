import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { MovieFilesService } from './movies_filmes.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiTags('Movie-Files')
@ApiBearerAuth()
@Controller('movie-files')
export class MovieFilesController {
    constructor(private movieFilesService: MovieFilesService) { }

    @ApiOperation({ summary: 'Filmning barcha fayllari' })
    @UseGuards(AuthGuard)
    @Get(':movie_id')
    async getByMovie(@Param('movie_id', ParseIntPipe) movieId: number) {
        return this.movieFilesService.getByMovie(movieId);
    }
@ApiOperation({ summary: 'Barcha fayllar' })
@UseGuards(AuthGuard)
@Get()
async getAll(@Req() req: any) {
    return this.movieFilesService.getAll(req.user.id);
}
    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Filmga fayl yuklash` })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                quality: { type: 'string', enum: ['p240', 'p360', 'p480', 'p720', 'p1080', 'p4K'] },
                language: { type: 'string', example: 'uz' },
                file: { type: 'string', format: 'binary' }
            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Post(':movie_id')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './src/uploads',
                filename: (_req, file, cb) => {
                    const filename = Date.now() + '.' + file.mimetype.split('/')[1];
                    cb(null, filename);
                }
            }),
            fileFilter: (_req, file, cb) => {
                const allowed = ['mp4', 'mkv', 'avi', 'webm'];
                const ext = file.originalname.split('.').pop();
                if (!allowed.includes(ext!)) {
                    return cb(new UnsupportedMediaTypeException('Faqat video yuklash mumkin (mp4, mkv, avi, webm)!'), false);
                }
                cb(null, true);
            }
        })
    )
    async upload(
        @Param('movie_id', ParseIntPipe) movieId: number,
        @Body() body: { quality: string; language: string },
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.movieFilesService.upload(movieId, body, file.filename);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} - Fayl o'chirish` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number) {
        return this.movieFilesService.delete(id);
    }
}