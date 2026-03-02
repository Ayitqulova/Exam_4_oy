import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from 'src/core/database/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

 async registerAdmin(payload: RegisterDto) {

  const existUser = await this.prisma.user.findFirst({
    where: { OR: 
      [{ email: payload.email },
      { username: payload.username }] }
  });

  if (existUser) {
    throw new ConflictException("Username yoki Email allaqachon mavjud");
  }

  const hashedPassword = await bcrypt.hash(payload.password_hash, 10);
 const result = await this.prisma.$transaction(async (prisma) => {

    const newUser = await prisma.user.create({
      data: {
        username: payload.username,
        email: payload.email,
        password_hash: hashedPassword,
        role: Role.ADMIN,
      }
    });

    await prisma.profiles.create({
      data: {
        user_id: newUser.id,
        full_name: payload.username,
        phone: "",
        country: ""
      }
    });

    return newUser;
  });

  return {
    success: true,
    message: "Admin  yaratildi ✅",
    userId: result.id
  };
}

async userRegister(payload: RegisterDto, avatarUrl?: string) { 
  const existUser = await this.prisma.user.findFirst({
    where: {
      OR: [
        { email: payload.email },
        { username: payload.username }
      ]
    }
  });

  if (existUser) {
    throw new ConflictException("Username yoki Email already mavjud");
  }

  const hashedPassword = await bcrypt.hash(payload.password_hash, 10);

  const result = await this.prisma.$transaction(async (prisma) => {

    const newUser = await prisma.user.create({
      data: {
        username: payload.username,
        email: payload.email,
        password_hash: hashedPassword,
        avatar_url: avatarUrl,
        role: Role.USER   
      }
    });

    await prisma.profiles.create({
      data: {
        user_id: newUser.id,
        full_name: payload.username, 
        phone: "",
        country: ""
      }
    });

    return newUser;
  });

  return {
    success: true,
    message: " Succesfully created ✅😊",
    userId: result.id
  };

}


  async userLogin(payload: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: payload.email_username },
          { username: payload.email_username }
        ]
      }
    });

    if (!user) {
      throw new UnauthorizedException("Login or password wrong");
    }

    
    const isMatch = await bcrypt.compare(payload.password, user.password_hash);
    if (!isMatch) {
      throw new UnauthorizedException("Login or password wrong");
    }

  
    const token = this.jwtService.sign({
      id: user.id,
      role: user.role,
      email: user.email
    });

    return {
      success: true,
      accessToken: token,
      message:"you are successful login"

    };
  }

  async userLogout(){
    return {
        success:true,
        message:"You successfully logged out"
    }
  }
}
