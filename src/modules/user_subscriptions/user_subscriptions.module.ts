import { Module } from '@nestjs/common';
import { UserSubscriptionsController } from './user_subscriptions.controller';
import { UserSubscriptionsService } from './user_subscriptions.service';

@Module({
  controllers: [UserSubscriptionsController],
  providers: [UserSubscriptionsService]
})
export class UserSubscriptionsModule {}
