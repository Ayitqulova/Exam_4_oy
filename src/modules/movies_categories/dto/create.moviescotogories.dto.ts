import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class CreateMovieCategoryDto {
    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsInt()
    movie_id: number;

    @ApiProperty({ example: 2 })
    @Type(() => Number)
    @IsInt()
    category_id: number;
}