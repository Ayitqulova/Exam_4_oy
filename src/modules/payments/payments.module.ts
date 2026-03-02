import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
  imports:[AuthModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, PrismaService]
})
export class PaymentsModule {}
