import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
    imports: [AuthModule],
    controllers: [CategoriesController],
    providers: [CategoriesService, PrismaService]
})
export class CategoriesModule {}