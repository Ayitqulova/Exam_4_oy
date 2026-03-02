import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller';
import { MoviesService } from './movies.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
    imports: [AuthModule],
    controllers: [MoviesController],
    providers: [MoviesService, PrismaService]
})
export class MoviesModule {}