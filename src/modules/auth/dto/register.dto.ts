import { ApiProperty } from "@nestjs/swagger"
import { IsOptional, IsString, MinLength } from "class-validator"

export class RegisterDto {
    @ApiProperty()
    @IsString()
    username: string

    @ApiProperty()
    @IsString()
    email: string

    @ApiProperty()
    @IsString()
    @MinLength(6)
    password_hash: string


    @ApiProperty()
    @IsOptional()
    avatar:any
}

