import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty } from "class-validator";

export class LoginDto {
  @ApiProperty({ example: 'Ayitqulova' })
  @IsNotEmpty()
  @IsString()
  email_username: string;

  @ApiProperty({ example: 'Ayitqulova99!' })
  @IsNotEmpty()
  @IsString()
  password: string;
}