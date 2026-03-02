import { Injectable, NotFoundException } from '@nestjs/common';
import { PaymentMethod, PaymentStatus } from '@prisma/client';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class PaymentsService {
    constructor(private prisma: PrismaService) { }

    async getMyPayment(id: number) {
        const payment = await this.prisma.payments.findMany({
            where: {
                subscription: {
                    id: id
                }
            },
            include: {
                subscription: {
                    select: {
                        plan: { select: { name: true, price: true } },
                        start_date: true,
                        end_date: true
                    }
                }
            }
        }); return {
            success: true,
            data: payment
        }
    }


    async getAllPayment() {
        const payment = await this.prisma.payments.findMany({
            include: {
                subscription: {
                    select: {
                        user: {
                            select: {
                                username: true,
                                email: true
                            }
                        }, 
                        plan:{select:{
                            name:true
                        }

                        }
                    }
                }
            }
        })

        return {
            success : true,
            data: payment
        }

    }

    async createPayment(payload){
        const payment = await this.prisma.user_subscriptions.findUnique({
            where:{
                id:payload.user_subscription_id
            }
        })

        if(!payment){
            throw new NotFoundException("Not found")
        }

        const newpayments = await this.prisma.payments.create({
            data:{
                user_subscription_id: payload.user_subscription_id,
                amount: payload.amount,
                payment_method: payload.payment_method,
                payment_details: payload.payment_details,
                status: PaymentStatus.completed
            }
        })

        return {
            success: true,
            message:"Payments yaratildi ✅",
            data: newpayments
        }
    
    }






}
