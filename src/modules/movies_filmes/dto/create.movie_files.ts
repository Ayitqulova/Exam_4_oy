// dto/create.movie-file.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { VideoQuality } from '@prisma/client';

export class CreateMovieFileDto {
    @ApiProperty({ enum: VideoQuality, example: 'p720' })
    @IsEnum(VideoQuality)
    quality: VideoQuality;

    @ApiPropertyOptional({ example: 'uz' })
    @IsOptional()
    @IsString()
    language?: string;

    @ApiProperty({ type: 'string', format: 'binary' })
    file: any;
}