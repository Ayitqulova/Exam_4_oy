import { Body, Controller, Post, UseGuards, Patch, UnsupportedMediaTypeException, UseInterceptors, UploadedFile } from '@nestjs/common';
import { AuthService } from "./auth.service";
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard'
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';


@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  
  @ApiConsumes('multipart/form-data')
    @ApiBody({
    schema: {
        type: 'object',
        properties: {
            username: { type: "string" },
            email: { type: "string" },
            password_hash: { type: "string" }, 
            avatar: { type: 'string', format: "binary" }
        }
    }
})
    @UseInterceptors(FileInterceptor('avatar', {
        storage: diskStorage({
            destination: './src/uploads',
            filename: (req, file, callback) => {
                const filename = Date.now() + '.' + file.mimetype.split('/')[1]
                callback(null, filename)
            },
        }),
        fileFilter:(req, file, cb) => {
            const existFile = ['png', 'jpeg', 'jpg']

            if(!existFile.includes(file.mimetype.split('/')[1])){
                cb(new UnsupportedMediaTypeException(), false)
            }

            cb(null, true)
        }
    }))
    @Post('register')
    registerUser(
        @Body() payload : RegisterDto,
        @UploadedFile() avatar? : Express.Multer.File
    ){
        return this.authService.userRegister(payload, avatar?.filename)
    }



  @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema:{
            type: 'object',
            properties: {
                username: {type: "string"},
                email: {type: "string"},
                password_hash: { type: "string" }, 
                avatar: { type: 'string', format: "binary" }
            }
        }
    })
    @UseInterceptors(FileInterceptor('avatar', {
        storage: diskStorage({
            destination: './src/uploads',
            filename: (req, file, callback) => {
                const filename = Date.now() + '.' + file.mimetype.split('/')[1]
                callback(null, filename)
            },
        }),
        fileFilter:(req, file, cb) => {
            const existFile = ['png', 'jpeg', 'jpg']

            if(!existFile.includes(file.mimetype.split('/')[1])){
                cb(new UnsupportedMediaTypeException(), false)
            }

            cb(null, true)
        }
    }))
  @Roles(Role.SUPERADMIN)
  @Post("register/admin")
  async registerAdmin( @Body() payload : RegisterDto){
    return this.authService.registerAdmin(payload)
  }

  @Post("login")
  async login(@Body() payload: LoginDto) {
    return this.authService.userLogin(payload);
  }

  @Post('logout')
  logout(){
    return this.authService.userLogout()
  }




}