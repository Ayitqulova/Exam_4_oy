import { Module } from '@nestjs/common';
import {ConfigModule} from '@nestjs/config'
// import { ServeStaticModule } from '@nestjs/serve-static';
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
    PrismaModule,
    AuthModule,
    ConfigModule.forRoot({isGlobal:true}),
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
    AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}


// ServeStaticModule.forRoot({
//     rootPath: join(process.cwd(),'src',"uploads")
//   }),