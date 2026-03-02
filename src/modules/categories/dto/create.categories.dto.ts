import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateCategoriesDto {
    @ApiProperty({ example: 'Action' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'action' })
    @IsString()
    slug: string;

    @ApiPropertyOptional({ example: 'Jangovar filmlar' })
    @IsOptional()
    @IsString()
    description?: string;
}