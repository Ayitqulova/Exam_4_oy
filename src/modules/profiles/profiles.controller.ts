import { Controller, Get, Put, Body, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { UpdateProfileDto } from './dto/profiles.dto';
import { ProfileService } from './profiles.service';

@ApiTags('Profile')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  
  @Get()
  async getMe(@Req() req: any) {
    return this.profileService.getMyProfile(req.user.id);
  }

  
  @Put()
  async updateMe(
    @Req() req: any,
    @Body() payload: UpdateProfileDto
  ) {
    return this.profileService.updateMyProfile(req.user.id, payload);
  }
}