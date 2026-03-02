import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/user/user.module';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { SubscriptionPlansModule } from './modules/subscription_plans/subscription_plans.module';
import { UserSubscriptionsModule } from './modules/user_subscriptions/user_subscriptions.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { MoviesModule } from './modules/movies/movies.module';
import { MoviesCategoriesModule } from './modules/movies_categories/movies_categories.module';
import { MoviesFilmesModule } from './modules/movies_filmes/movies_filmes.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { WatchHistoryModule } from './modules/watch_history/watch_history.module';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaModule } from './core/database/prisma.module';

@Module({  
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        PrismaModule,
        AuthModule,
        UsersModule,
        ProfilesModule,
        SubscriptionPlansModule,
        UserSubscriptionsModule,
        PaymentsModule,
        CategoriesModule,
        MoviesModule,
        MoviesCategoriesModule,
        MoviesFilmesModule,
        FavoritesModule,
        ReviewsModule,
        WatchHistoryModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}