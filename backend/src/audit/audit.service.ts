import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async log(action: string, userId?: string) {
    return this.prisma.auditLog.create({
      data: {
        action,
        userId: userId ?? null,
      },
    });
  }
}