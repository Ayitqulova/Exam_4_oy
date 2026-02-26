import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdateProfileDto {
    @ApiProperty({ example: 'Aliyev Valijon' })
    @IsString()
    @IsNotEmpty()
    full_name: string;

    @ApiPropertyOptional({ example: '+998901234567' })
    @IsString()
    @IsOptional()
    phone?: string;

    @ApiPropertyOptional({ example: 'Uzbekistan' })
    @IsString()
    @IsOptional()
    country?: string;
}