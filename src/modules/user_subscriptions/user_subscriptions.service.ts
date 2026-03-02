import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateUserSubscriptionDto } from './dto/create.usersubscription.dto';
import { SubscriptionStatus } from '@prisma/client';

@Injectable()
export class UserSubscriptionsService {
    constructor(private prisma: PrismaService) {}

    async getMySubscriptions(userId: number) {
        const subscriptions = await this.prisma.user_subscriptions.findMany({
            where: { user_id: userId },
            include: {
                plan: {
                    select: {
                        name: true,
                        price: true,
                        duration_days: true,
                        features: true
                    }
                }
            }
        });

        return {
            success: true,
            data: subscriptions
        };
    }

    async getAllSubscriptions() {
        const subscriptions = await this.prisma.user_subscriptions.findMany({
            include: {
                user: {
                    select: {
                        username: true,
                        email: true
                    }
                },
                plan: {
                    select: {
                        name: true,
                        price: true,
                        duration_days: true
                    }
                }
            }
        });

        return {
            success: true,
            data: subscriptions
        };
    }async createSubscription(userId: number, payload: CreateUserSubscriptionDto) {
    const plan = await this.prisma.subscription_plans.findUnique({
        where: { id: payload.plan_id }
    });

    if (!plan) throw new NotFoundException('Obuna topilmadi');
    if (!plan.is_active) throw new ConflictException('Obuna faol emas');

    const activeSubscription = await this.prisma.user_subscriptions.findFirst({
        where: {
            user_id: userId,
            status: SubscriptionStatus.active
        }
    });
    if (activeSubscription) {
        throw new ConflictException('Sizda faol obuna mavjud');
    }

    const start_date = new Date();
    const end_date = new Date();
    end_date.setDate(end_date.getDate() + plan.duration_days);

    const subscription = await this.prisma.user_subscriptions.create({
        data: {
            user_id: userId,
            plan_id: payload.plan_id,
            start_date,
            end_date,
            status: SubscriptionStatus.active,
            auto_renew: payload.auto_renew ?? false
        },
        include: {
            plan: {
                select: {
                    name: true,
                    price: true,
                    duration_days: true,
                    features: true
                }
            }
        }
    });

    const payment = await this.prisma.payments.create({
        data: {
            user_subscription_id: subscription.id,
            amount: plan.price,
            payment_method: payload.payment_method,
            payment_details: payload.payment_details ?? {},
            status: 'completed'
        }
    });

    return {
        success: true,
        message: 'Obuna sotib olindi ✅',
        data: {
            subscription: {
                id: subscription.id,
                plan: subscription.plan,
                start_date: subscription.start_date,
                end_date: subscription.end_date,
                status: subscription.status,
                auto_renew: subscription.auto_renew
            },
            payment: {
                id: payment.id,
                amount: payment.amount,
                payment_method: payment.payment_method,
                status: payment.status,
                created_at: payment.created_at
            }
        }
    };
}

    async cancelSubscription(id: number, userId: number) {
        const subscription = await this.prisma.user_subscriptions.findFirst({
            where: { id, user_id: userId }
        });

        if (!subscription) throw new NotFoundException("Obuna topilmadi");

        if (subscription.status === SubscriptionStatus.canceled) {
            throw new ConflictException("This subscription already cancelled");
        }

        const updated = await this.prisma.user_subscriptions.update({
            where: { id },
            data: { status: SubscriptionStatus.canceled }
        });

        return {
            success: true,
            message: "Obuna bekor qilindi",
            data: { id: updated.id, status: updated.status }
        };
    }

    async updateStatus(id: number, payload: CreateUserSubscriptionDto) {
        const subscription = await this.prisma.user_subscriptions.findUnique({
            where: { id }
        });

        if (!subscription) throw new NotFoundException("Not found");

        const updated = await this.prisma.user_subscriptions.update({
            where: { id },
            data: { status: payload.status }
        });

        return {
            success: true,
            message: "Obuna update",
            data: updated
        };
    }
}