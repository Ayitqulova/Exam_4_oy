import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateSubscriptionPlanDto } from './dto/create.subscription.dto';

@Injectable()
export class SubscriptionPlansService {
    constructor(private prisma: PrismaService) {}

    async getActivePlans() {
        const plans = await this.prisma.subscription_plans.findMany({
            where: { is_active: true }
        });

        return {
            success: true,
            data: plans
        };
    }

    async getAllPlans() {
        const plans = await this.prisma.subscription_plans.findMany();

        return {
            success: true,
            data: plans
        };
    }

    async createPlan(dto: CreateSubscriptionPlanDto) {
        const existing = await this.prisma.subscription_plans.findFirst({
            where: { name: dto.name }
        });

        if (existing) throw new ConflictException();

        const plan = await this.prisma.subscription_plans.create({
            data: {
                name: dto.name,
                price: dto.price,
                duration_days: dto.duration_days,
                features: dto.features,
                is_active: dto.is_active ?? true
            }
        });

        return {
            success: true,
            message: "Obuna  yaratildi",
            data: plan
        };
    }

    async updatePlan(id: number, dto: CreateSubscriptionPlanDto) {
        const plan = await this.prisma.subscription_plans.findUnique({
            where: { id }
        });

        if (!plan) throw new NotFoundException("Obuna  topilmadi");

        const updated = await this.prisma.subscription_plans.update({
            where: { id },
            data: dto
        });

        return {
            success: true,
            message: "Obuna yangilandi",
            data: updated
        };
    }

    async toggleActive(id: number) {
        const plan = await this.prisma.subscription_plans.findUnique({
            where: { id }
        });

        if (!plan) throw new NotFoundException("Obuna topilmadi");

        const updated = await this.prisma.subscription_plans.update({
            where: { id },
            data: { is_active: !plan.is_active }
        });

        return {
            success: true,
            message: `Reja ${updated.is_active ? 'faollashtirildi ✅' : 'deaktiv qilindi ❌'}`,
            data: { id: updated.id, is_active: updated.is_active }
        };
    }

    async deletePlan(id: number) {
        const plan = await this.prisma.subscription_plans.findUnique({
            where: { id },
            include: { subscriptions: true }
        });

        if (!plan) throw new NotFoundException("Obuna rejasi topilmadi");

        if (plan.subscriptions.length > 0) {
            throw new ConflictException(
                "Bu rejaga ulangan foydalanuvchilar mavjud, o'chirib bo'lmaydi."
            );
        }

        await this.prisma.subscription_plans.delete({ where: { id } });

        return {
            success: true,
            message: "Obuna o'chirildi ✅"
        };
    }
}