import {Controller,Get,Param,ParseIntPipe,Put,Delete, Body,UseGuards} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { Roles } from 'src/common/decorators/role';
import { UsersService } from './user.service';
import { CreateUserDto } from './dto/create.user.dto';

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


  @ApiOperation({
    summary: `${Role.ADMIN} ${Role.SUPERADMIN}`,
    description: "Userni yangilash"
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @Put(':id')
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: CreateUserDto
  ) {
    return this.usersService.updateUser(id, payload);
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