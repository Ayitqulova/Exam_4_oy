import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { PaymentMethod, PaymentStatus } from "@prisma/client";
import { IsEnum, IsNumber, IsObject, IsOptional, IsString } from "class-validator";


export class CreatePaymentsDto{

    @ApiProperty()
    @IsNumber()
    user_subscription_id    :number

    @ApiProperty({ example: 49.99})
    @IsNumber()
    amount : number


    @ApiProperty({enum: PaymentMethod})
    @IsEnum(PaymentMethod)
    payment_method : PaymentMethod
    @ApiProperty({ example: { card_number: '4242XXXXXXXX4242' } })
    @IsObject()
    payment_details: object;

    @ApiProperty({ enum: PaymentStatus, required: false })
    @IsEnum(PaymentStatus)
    @IsOptional()
    status?: PaymentStatus;



}