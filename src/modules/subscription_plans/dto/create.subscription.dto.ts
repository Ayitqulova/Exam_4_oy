import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateSubscriptionPlanDto {
    @ApiProperty({ example: 'Premium' })
    @IsString()
    name: string;

    @ApiProperty({ example: 49.99 })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({ example: 30 })
    @Type(() => Number)
    @IsInt()
    @Min(0)
    duration_days: number;

    @ApiProperty({ example: ['HD sifatli kinolar', 'Reklamasiz'] })
    @IsArray()
    @IsString({ each: true })
    features: string[];

    @ApiProperty({ example: true, required: false })
    @IsBoolean()
    @IsOptional()
    is_active?: boolean;
}