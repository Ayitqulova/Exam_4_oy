import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty } from "class-validator";

export class LoginDto {
  @ApiProperty({ example: 'sevinch@gmail.com' })
  @IsNotEmpty()
  @IsString()
  email_username: string;

  @ApiProperty({ example: 'Sevinch99!' })
  @IsNotEmpty()
  @IsString()
  password: string;
}