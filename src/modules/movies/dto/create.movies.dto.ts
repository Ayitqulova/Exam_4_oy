import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { SubscriptionType } from "@prisma/client";
import { Type } from "class-transformer";
import { IsEnum, IsInt, IsOptional, IsString } from "class-validator";

export class CreateMovieDto {

  @ApiProperty({ example: "Inception" })
  @IsString()
  title: string;

  @ApiProperty({ example: "inception-2010" })
  @IsString()
  slug: string;

  @ApiPropertyOptional({ example: "Kino haqida..." })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 2010 })
  @Type(() => Number)
  @IsInt()
  release_year: number;

  @ApiProperty({ example: 148 })
  @Type(() => Number)
  @IsInt()
  duration_minutes: number;

  @ApiPropertyOptional({ enum: SubscriptionType })
  @IsOptional()
  @IsEnum(SubscriptionType)
  subscription_type?: SubscriptionType;

  @ApiPropertyOptional({ example: "1,2" })
  @IsOptional()
  @IsString()
  category_ids?: string;

  @ApiPropertyOptional({ type: 'string', format: 'binary' })
  @IsOptional()
  poster?: any;
}