import { Module } from '@nestjs/common';
import { MoviesFilmesController } from './movies_filmes.controller';
import { MoviesFilmesService } from './movies_filmes.service';

@Module({
  controllers: [MoviesFilmesController],
  providers: [MoviesFilmesService]
})
export class MoviesFilmesModule {}
