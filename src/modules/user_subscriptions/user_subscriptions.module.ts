import { Module } from '@nestjs/common';
import { UserSubscriptionsService } from './user_subscriptions.service';
import { UserSubscriptionsController } from './user_subscriptions.controller';
import { PrismaService } from 'src/core/database/prisma.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports:[AuthModule],
    controllers: [UserSubscriptionsController],
    providers: [UserSubscriptionsService, PrismaService],
    exports: [UserSubscriptionsService]
})
export class UserSubscriptionsModule {}