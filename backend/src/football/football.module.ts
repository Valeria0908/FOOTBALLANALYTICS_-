import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { FootballService } from './football.service.js';
import { FootballController } from './football.controller.js';

@Module({
  imports: [PrismaModule],
  controllers: [FootballController],
  providers: [FootballService],
})
export class FootballModule {}