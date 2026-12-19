
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomBytes, createHash } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SessionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private generateRefreshToken(): string {
    return randomBytes(64).toString('hex');
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private getRefreshExpiresAt(): Date {
    const expiresIn =
      this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') ?? '7d';

    return new Date(Date.now() + this.parseDuration(expiresIn));
  }

  async createSession(userId: string) {
    const refreshToken = this.generateRefreshToken();
    const tokenHash = this.hashToken(refreshToken);
    const expiresAt = this.getRefreshExpiresAt();

    await this.prisma.refreshSession.create({
      data: {
        userId,
        tokenHash,
        expiresAt,
      },
    });

    return {
      refreshToken,
      expiresAt,
    };
  }

  async rotateSession(refreshToken: string) {
    const tokenHash = this.hashToken(refreshToken);
    const newRefreshToken = this.generateRefreshToken();
    const newTokenHash = this.hashToken(newRefreshToken);
    const now = new Date();
    const expiresAt = this.getRefreshExpiresAt();

    const result = await this.prisma.$transaction(async (tx) => {
      const session = await tx.refreshSession.findUnique({
        where: { tokenHash },
      });

      if (!session) {
        return { status: 'invalid' as const };
      }

      if (session.revokedAt) {
        await tx.refreshSession.updateMany({
          where: {
            familyId: session.familyId,
            revokedAt: null,
          },
          data: {
            revokedAt: now,
          },
        });

        return { status: 'reused' as const };
      }

      if (session.expiresAt <= now) {
        return { status: 'expired' as const };
      }

      const revoked = await tx.refreshSession.updateMany({
        where: {
          id: session.id,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: {
          revokedAt: now,
        },
      });

      if (revoked.count !== 1) {
        await tx.refreshSession.updateMany({
          where: {
            familyId: session.familyId,
            revokedAt: null,
          },
          data: {
            revokedAt: now,
          },
        });

        return { status: 'reused' as const };
      }

      const newSession = await tx.refreshSession.create({
        data: {
          userId: session.userId,
          familyId: session.familyId,
          tokenHash: newTokenHash,
          expiresAt,
        },
      });

      await tx.refreshSession.update({
        where: { id: session.id },
        data: {
          replacedBySessionId: newSession.id,
        },
      });

      return {
        status: 'success' as const,
        userId: session.userId,
      };
    });

    if (result.status !== 'success') {
      throw new UnauthorizedException(
        'Invalid or expired refresh token',
      );
    }

    return {
      userId: result.userId,
      refreshToken: newRefreshToken,
      expiresAt,
    };
  }

  private parseDuration(duration: string): number {
    const match = duration.match(/^(\d+)([smhd])$/);

    if (!match) {
      throw new Error('Invalid JWT_REFRESH_EXPIRES_IN format');
    }

    const value = Number(match[1]);
    const unit = match[2];

    const multipliers: Record<string, number> = {
      s: 1000,
      m: 60 * 1000,
      h: 60 * 60 * 1000,
      d: 24 * 60 * 60 * 1000,
    };

    return value * multipliers[unit];
  }

async revokeSession(refreshToken: string) {
  const tokenHash = this.hashToken(refreshToken);

  await this.prisma.refreshSession.updateMany({
    where: {
      tokenHash,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}

async revokeAllSessions(userId: string) {
  await this.prisma.refreshSession.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}

async getUserSessions(userId: string) {
  return this.prisma.refreshSession.findMany({
    where: {
      userId,
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
    },
    select: {
      id: true,
      createdAt: true,
      expiresAt: true,
      revokedAt: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

async revokeSessionById(userId: string, sessionId: string) {
  const result = await this.prisma.refreshSession.updateMany({
    where: {
      id: sessionId,
      userId,
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return {
    success: result.count === 1,
  };
}

}
