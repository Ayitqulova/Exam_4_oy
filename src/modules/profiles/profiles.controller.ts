import { Body, Controller, Param, ParseIntPipe, Put, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { ProfilesService } from './profiles.service';
import { UpdateProfileDto } from './dto/profiles.dto';

@ApiTags('Profiles')
@ApiBearerAuth()
@Controller('profile')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) {}

    @ApiOperation({
        summary: "Profilni yangilash",
        description: "Foydalanuvchi o'z profil ma'lumotlarini va avatarini yangilashi mumkin"
    })
    @UseGuards(AuthGuard)
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                full_name: { type: 'string' },
                phone: { type: 'string' },
                country: { type: 'string' },
                avatar: { type: 'string', format: 'binary', nullable: true }
            }
        }
    })
    @UseInterceptors(FileInterceptor("avatar", {
        storage: diskStorage({
            destination: "./src/uploads/avatars",
            filename: (req, file, cb) => {
                const filename = Date.now() + "." + file.mimetype.split("/")[1];
                cb(null, filename);
            }
        })
    }))
    @Put('/:id')
    async updateProfile(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateProfileDto,
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.profilesService.updateProfile(id, payload, file?.filename);
    }
}