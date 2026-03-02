import {Controller,Get,Param,ParseIntPipe,Put,Delete, Body,UseGuards, UnsupportedMediaTypeException, UseInterceptors, Post, UploadedFile} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { Roles } from 'src/common/decorators/role';
import { UsersService } from './user.service';
import { CreateUserDto } from './dto/create.user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @ApiOperation({
    summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
    description: "Barcha userlarni olish"
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Get('all')
  async getAllUser() {
    return this.usersService.getAllUser();
  }


  @ApiOperation({
    summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
    description: "Bitta userni olish"
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Get(':id')
  async getOneUser(
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.usersService.getOneUser(id);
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
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(Role.ADMIN, Role.SUPERADMIN)
   @UseGuards(AuthGuard)
    @Put(':id')
    registerUser(
        @Param('id', ParseIntPipe) id : number,
        @Body() payload : CreateUserDto,
        @UploadedFile() avatar? : Express.Multer.File
    ){
        return this.usersService.updateUser(id, payload, avatar?.filename)
    }
  


  @ApiOperation({
    summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
    description: "Userni o'chirish"
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Delete(':id')
  async deleteUser(
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.usersService.deleteUser(id);
  }
}