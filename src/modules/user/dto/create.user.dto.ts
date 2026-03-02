import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { Role } from "@prisma/client";

export class CreateUserDto {

  @ApiProperty({ example: "alijon" })
  @IsString()
  username: string;

  @ApiProperty({ example: "alijon@example.com" })
  @IsEmail()
  email: string;

  @ApiProperty({ example: "12345678" })
  @IsString()
  @MinLength(6)
  password_hash: string;

  @ApiPropertyOptional({ enum: Role })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;


  @ApiProperty()
  @IsOptional()
  avatar: any
}

