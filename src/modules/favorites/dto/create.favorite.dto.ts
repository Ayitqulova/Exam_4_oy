import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class CreateFavoriteDto {
    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsInt()
    movie_id: number;
}