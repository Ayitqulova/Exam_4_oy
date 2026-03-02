import { Module } from '@nestjs/common';
import { MovieCategoriesController } from './movies_categories.controller';
import { MovieCategoriesService } from './movies_categories.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
    imports: [AuthModule],
    controllers: [MovieCategoriesController],
    providers: [MovieCategoriesService, PrismaService]
})
export class MoviesCategoriesModule {}