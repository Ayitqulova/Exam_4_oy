import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AuthGuard } from 'src/common/guard/jwt.auth.guard';
import { RoleGuard } from 'src/common/guard/role.auth.guard';
import { Roles } from 'src/common/decorators/role';
import { CreatePaymentsDto } from './dto/create.payment.dto';


@ApiTags('Payments')
@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
    constructor(private paymentService: PaymentsService){}

    @ApiOperation({
        summary:` ${Role.USER}`
    })
    @UseGuards(AuthGuard)
    @Get('mine')
    getMyPayment(@Req() req: any){
        return this.paymentService.getMyPayment(req.user.id)
    }


      @ApiOperation({
        summary:` ${Role.ADMIN} ${Role.SUPERADMIN}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    @Get('all')
     getAllPayment(){
        return this.paymentService.getAllPayment()
    }
     @ApiOperation({
        summary:` ${Role.USER}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @Roles(Role.ADMIN, Role.SUPERADMIN, Role.USER)
    @Post()
    createPayment(
        @Body() payload: CreatePaymentsDto
    ){
        return this.paymentService.createPayment(payload)
    }



}
