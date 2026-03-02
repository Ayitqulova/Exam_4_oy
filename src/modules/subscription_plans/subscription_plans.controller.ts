import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { SubscriptionPlansService } from './subscription_plans.service';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CreateSubscriptionPlanDto } from './dto/create.subscription.dto';

@ApiBearerAuth()
@Controller('subscription-plans')
export class SubscriptionPlansController {
    constructor(private service: SubscriptionPlansService) {}

    @ApiOperation({ summary: 'Barcha aktiv rejalar — Hamma uchun ' })
    @Get()
    getActivePlans() {
        return this.service.getActivePlans();
    }

    @ApiOperation({ summary: `Barcha rejalar — ${Role.ADMIN} ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get('all')
    getAllPlans() {
        return this.service.getAllPlans();
    }

    @ApiOperation({ summary: `Yangi  — ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.SUPERADMIN)
    @Post()
    createPlan(@Body() dto: CreateSubscriptionPlanDto) {
        return this.service.createPlan(dto);
    }

    @ApiOperation({ summary: ` yangilash — ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.SUPERADMIN)
    @Put(':id')
    updatePlan(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: CreateSubscriptionPlanDto
    ) {
        return this.service.updatePlan(id, dto);
    }

    @ApiOperation({ summary: `Aktiv|Deaktiv — ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.SUPERADMIN)
    @Patch(':id/toggle')
    toggleActive(@Param('id', ParseIntPipe) id: number) {
        return this.service.toggleActive(id);
    }

    @ApiOperation({ summary: `Rejani o'chirish — ${Role.SUPERADMIN}` })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.SUPERADMIN)
    @Delete(':id')
    deletePlan(@Param('id', ParseIntPipe) id: number) {
        return this.service.deletePlan(id);
    }
}