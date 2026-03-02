import { Module } from '@nestjs/common';
import { ProfileController } from './profiles.controller';
import { ProfileService } from './profiles.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
    imports: [AuthModule],
    controllers: [ProfileController],
    providers: [ProfileService, PrismaService],
})
export class ProfilesModule {}