import { Module } from '@nestjs/common';
import { MovieFilesController } from './movies_filmes.controller';
import { MovieFilesService } from './movies_filmes.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
    imports: [AuthModule],
    controllers: [MovieFilesController],
    providers: [MovieFilesService, PrismaService]
})
export class MoviesFilmesModule {}