import { Module } from '@nestjs/common';
import { SubscriptionPlansService } from './subscription_plans.service';
import { SubscriptionPlansController } from './subscription_plans.controller';
import { PrismaService } from 'src/core/database/prisma.service';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports:[ AuthModule],
    controllers: [SubscriptionPlansController],
    providers: [SubscriptionPlansService, PrismaService],
    exports: [SubscriptionPlansService]
})
export class SubscriptionPlansModule {}