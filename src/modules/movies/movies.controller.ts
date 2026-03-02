import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { MoviesService } from './movies.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { CreateMovieDto } from './dto/create.movies.dto';


@ApiBearerAuth()
@Controller('movies')
export class MoviesController {
    constructor(private movieService: MoviesService) { }




    @UseGuards(AuthGuard)
@Get(':id')
getMovieById(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any
) {
    return this.movieService.getMovieById(id, req.user.id);
}
    @ApiOperation({
        summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
        description: "Barcha movie olish"
    })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get('all')
    async getAllMovie() {
        return this.movieService.getAllMovie()
    }


    @ApiOperation({
        summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
        description: "Bitta movie olish"
    })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get(':id')
    async getOneMovie(
        @Param('id', ParseIntPipe) id: number
    ) {
        return this.movieService.getOneMovie(id)
    }

@ApiOperation({
  summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
  description: "Kino yaratish"
})
@ApiConsumes('multipart/form-data')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      title:             { type: 'string' },
      slug:              { type: 'string' },
      description:       { type: 'string' },
      release_year:      { type: 'number' },
      duration_minutes:  { type: 'number' },
      subscription_type: { type: 'string', enum: ['free', 'premium'] },
      category_ids:      { type: 'string', example: '1,2' },
      poster:            { type: 'string', format: 'binary' },
    }
  }
})
@UseGuards(AuthGuard, RoleGuard)
@Roles(Role.ADMIN, Role.SUPERADMIN)
@Post()
@UseInterceptors(
  FileInterceptor('poster', {
    storage: diskStorage({
      destination: './src/uploads',
      filename: (_req, file, cb) => {
        const filename = Date.now() + '.' + file.mimetype.split('/')[1];
        cb(null, filename);
      },
    }),
    fileFilter: (_req, file, cb) => {
      const allowed = ['png', 'jpeg', 'jpg'];
      if (!allowed.includes(file.mimetype.split('/')[1])) {
        return cb(new UnsupportedMediaTypeException(), false);
      }
      cb(null, true);
    },
  }),
)
async createMovie(
  @Req() req: any,
  @Body() body: CreateMovieDto,
  @UploadedFile() poster?: Express.Multer.File,
) {
  return this.movieService.createMovie(req.user.id, body, poster?.filename);
}



@ApiOperation({
  summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
  description: "Kino update qilish"
})
@ApiConsumes('multipart/form-data')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      title:             { type: 'string' },
      slug:              { type: 'string' },
      description:       { type: 'string' },
      release_year:      { type: 'number' },
      duration_minutes:  { type: 'number' },
      subscription_type: { type: 'string', enum: ['free', 'premium'] },
      category_ids:      { type: 'string', example: '1,2' },
      poster:            { type: 'string', format: 'binary' },
    }
  }
})
@UseGuards(AuthGuard, RoleGuard)
@Roles(Role.ADMIN, Role.SUPERADMIN)
@Put()
@UseInterceptors(
  FileInterceptor('poster', {
    storage: diskStorage({
      destination: './src/uploads',
      filename: (_req, file, cb) => {
        const filename = Date.now() + '.' + file.mimetype.split('/')[1];
        cb(null, filename);
      },
    }),
    fileFilter: (_req, file, cb) => {
      const allowed = ['png', 'jpeg', 'jpg'];
      if (!allowed.includes(file.mimetype.split('/')[1])) {
        return cb(new UnsupportedMediaTypeException(), false);
      }
      cb(null, true);
    },
  }),
)
async updateMovie(
  @Req() req: any,
  @Body() body: CreateMovieDto,
  @UploadedFile() poster?: Express.Multer.File,
) {
  return this.movieService.updateMovie(req.user.id, body, poster?.filename);
}

@ApiOperation({
  summary: `${Role.ADMIN}  ${Role.SUPERADMIN}`
})
@UseGuards(AuthGuard, RoleGuard)
@Roles(Role.ADMIN, Role.SUPERADMIN)
@Delete(':id')
delete(@Param('id', ParseIntPipe) id : number){
  return this.movieService.deleteMovie(id)
}
}






