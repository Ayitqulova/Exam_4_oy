import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod, SubscriptionStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsObject, IsOptional } from 'class-validator';

export class CreateUserSubscriptionDto {
    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsInt()
    plan_id: number;

    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    auto_renew?: boolean;

    @ApiProperty({ enum: PaymentMethod, example: 'card' })
    @IsEnum(PaymentMethod)
    payment_method: PaymentMethod;

    @ApiPropertyOptional({ example: { card_number: '9860010110567541', expiry: '04/26' } })
    @IsOptional()
    @IsObject()
    payment_details?: object;

    @ApiPropertyOptional({ enum: SubscriptionStatus })
    @IsOptional()
    @IsEnum(SubscriptionStatus)
    status?: SubscriptionStatus;
}