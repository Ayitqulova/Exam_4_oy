import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UserSubscriptionsService } from './user_subscriptions.service';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CreateUserSubscriptionDto } from './dto/create.usersubscription.dto';

@ApiBearerAuth()
@Controller('subscriptions')
export class UserSubscriptionsController {
    constructor(private service: UserSubscriptionsService) {}

    @ApiOperation({ summary: `${Role.USER} — o'z obunalarini ko'rish` })
    @UseGuards(AuthGuard)
    @Get('my')
    getMySubscriptions(@Req() req: any) {
        return this.service.getMySubscriptions(req.user.id);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} — hamma obunalar` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get('all')
    getAllSubscriptions() {
        return this.service.getAllSubscriptions();
    }

    @ApiOperation({ summary: `${Role.USER} —  sotib olish` })
    @UseGuards(AuthGuard)
    @Post()
    createSubscription(
        @Req() req: any,
        @Body() payload: CreateUserSubscriptionDto
    ) {
        return this.service.createSubscription(req.user.id, payload);
    }

    @ApiOperation({ summary: `${Role.USER} —  bekor qilish` })
    @UseGuards(AuthGuard)
    @Patch(':id/cancel')
    cancelSubscription(
        @Req() req: any,
        @Param('id', ParseIntPipe) id: number
    ) {
        return this.service.cancelSubscription(id, req.user.id);
    }

    @ApiOperation({ summary: `${Role.ADMIN} ${Role.SUPERADMIN} ` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Patch(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: CreateUserSubscriptionDto
    ) {
        return this.service.updateStatus(id, payload);
    }
}