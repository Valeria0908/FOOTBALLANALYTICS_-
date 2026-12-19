import {
  Injectable,
  ConflictException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import {
  randomBytes,
  createHash,
  scrypt,
  timingSafeEqual,
} from 'node:crypto';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from '../mail/mail.service.js';
import { JwtService } from '@nestjs/jwt';
import { SessionsService } from '../sessions/sessions.service.js';
import { AuditService } from '../audit/audit.service.js';

@Injectable()
export class AuthService {
  constructor(
  private readonly usersService: UsersService,
  private readonly prisma: PrismaService,
  private readonly mailService: MailService,
  private readonly jwtService: JwtService,
  private readonly sessionsService: SessionsService,
  private readonly auditService: AuditService,
) {}
private generateToken(): string {
  return randomBytes(32).toString('hex');
}

private hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

  private async hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16).toString('hex');

    return new Promise((resolve, reject) => {
      scrypt(password, salt, 64, (error, derivedKey) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(`${salt}:${derivedKey.toString('hex')}`);
      });
    });
  }

  private async verifyPassword(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const [salt, key] = storedHash.split(':');

  if (!salt || !key || !/^[0-9a-f]+$/i.test(key) || key.length !== 128) {
    return false;
  }

  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(
        timingSafeEqual(
          derivedKey,
          Buffer.from(key, 'hex'),
        ),
      );
    });
  });
}

  async register(registerDto: RegisterDto) {
  const email = registerDto.email.trim().toLowerCase();

  const existingUser = await this.usersService.findByEmail(email);

  if (existingUser) {
    throw new ConflictException('Email is already registered');
  }

  const passwordHash = await this.hashPassword(registerDto.password);

  const user = await this.usersService.create(email, passwordHash);
  await this.auditService.log('REGISTER', user.id);

  await this.sendVerificationToken(user.id, email);

  return {
    message: 'Registration successful. Please verify your email.',
  };
}
  private async sendVerificationToken(userId: string, email: string) {
  const token = this.generateToken();
  const tokenHash = this.hashToken(token);

  await this.prisma.oneTimeToken.create({
    data: {
      userId,
      tokenHash,
      purpose: 'EMAIL_VERIFICATION',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  await this.mailService.sendVerificationEmail(email, token);
}

async verifyEmail(token: string) {
  const tokenHash = this.hashToken(token);
  const now = new Date();

  const verificationToken = await this.prisma.oneTimeToken.findFirst({
    where: {
      tokenHash,
      purpose: 'EMAIL_VERIFICATION',
      usedAt: null,
      expiresAt: {
        gt: now,
      },
    },
  });

  if (!verificationToken) {
    throw new BadRequestException(
      'Invalid or expired verification token',
    );
  }

  await this.prisma.$transaction(async (tx) => {
    const consumed = await tx.oneTimeToken.updateMany({
      where: {
        id: verificationToken.id,
        usedAt: null,
        expiresAt: {
          gt: now,
        },
      },
      data: {
        usedAt: now,
      },
    });

    if (consumed.count !== 1) {
      throw new BadRequestException(
        'Invalid or expired verification token',
      );
    }

    await tx.user.update({
      where: {
        id: verificationToken.userId,
      },
      data: {
        emailVerifiedAt: now,
      },
    });
  });

  return {
    message: 'Email successfully verified',
  };
}


async resendVerification(email: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await this.usersService.findByEmail(normalizedEmail);

  if (user && !user.emailVerifiedAt) {
    await this.prisma.oneTimeToken.updateMany({
      where: {
        userId: user.id,
        purpose: 'EMAIL_VERIFICATION',
        usedAt: null,
      },
      data: {
        usedAt: new Date(),
      },
    });

    await this.sendVerificationToken(user.id, normalizedEmail);
  }

  return {
    message: 'If the account exists and requires verification, an email will be sent.',
  };
}


async forgotPassword(email: string) {
  const normalizedEmail = email.toLowerCase().trim();
  const user = await this.usersService.findByEmail(normalizedEmail);

  if (!user || !user.emailVerifiedAt) {
    return {
      message:
        'If the account exists and is verified, password reset instructions will be sent to the email.',
    };
  }

  const now = new Date();

  // Invalidate previous unused password reset tokens.
  await this.prisma.oneTimeToken.updateMany({
    where: {
      userId: user.id,
      purpose: 'PASSWORD_RESET',
      usedAt: null,
    },
    data: {
      usedAt: now,
    },
  });

  const token = this.generateToken();

  await this.prisma.oneTimeToken.create({
    data: {
      userId: user.id,
      tokenHash: this.hashToken(token),
      purpose: 'PASSWORD_RESET',
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  await this.mailService.sendPasswordResetEmail(
    normalizedEmail,
    token,
  );

  return {
    message:
      'If the account exists and is verified, password reset instructions will be sent to the email.',
  };
}



async resetPassword(token: string, newPassword: string) {
  const tokenHash = this.hashToken(token);
  const now = new Date();

  const passwordToken = await this.prisma.oneTimeToken.findFirst({
    where: {
      tokenHash,
      purpose: 'PASSWORD_RESET',
      usedAt: null,
      expiresAt: {
        gt: now,
      },
    },
  });

  if (!passwordToken) {
    throw new BadRequestException(
      'Invalid or expired password reset token',
    );
  }

  const passwordHash = await this.hashPassword(newPassword);

  await this.prisma.$transaction(async (tx) => {
    const consumed = await tx.oneTimeToken.updateMany({
      where: {
        id: passwordToken.id,
        usedAt: null,
        expiresAt: {
          gt: now,
        },
      },
      data: {
        usedAt: now,
      },
    });

    if (consumed.count !== 1) {
      throw new BadRequestException(
        'Invalid or expired password reset token',
      );
    }

    await tx.user.update({
      where: {
        id: passwordToken.userId,
      },
      data: {
        passwordHash,
      },
    });

    await tx.refreshSession.updateMany({
      where: {
        userId: passwordToken.userId,
        revokedAt: null,
      },
      data: {
        revokedAt: now,
      },
    });
  });

  await this.auditService.log(
    'PASSWORD_RESET',
    passwordToken.userId,
  );

  return {
    message: 'Password successfully changed. Please log in again.',
  };
}


async login(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await this.usersService.findByEmail(normalizedEmail);

  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }

  const isPasswordValid = await this.verifyPassword(
    password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new UnauthorizedException('Invalid email or password');
  }

  if (!user.emailVerifiedAt) {
    throw new ForbiddenException(
      'Please verify your email before logging in.',
    );
  }

  const accessToken = await this.jwtService.signAsync({
    sub: user.id,
    role: user.role,
  });

  const session = await this.sessionsService.createSession(user.id);
  await this.auditService.log('LOGIN', user.id);

  return {
  accessToken,
  refreshToken: session.refreshToken,
  expiresAt: session.expiresAt,
  user: {
    id: user.id,
    email: user.email,
    role: user.role,
  },
};
}

async refresh(refreshToken: string) {
  const session = await this.sessionsService.rotateSession(refreshToken);

  const user = await this.usersService.findById(session.userId);

  if (!user) {
    throw new UnauthorizedException('User not found');
  }

  const accessToken = await this.jwtService.signAsync({
    sub: user.id,
    role: user.role,
  });

  return {
    accessToken,
    refreshToken: session.refreshToken,
    expiresAt: session.expiresAt,
  };
}

async logout(refreshToken: string) {
  await this.sessionsService.revokeSession(refreshToken);

  return {
    message: 'Successfully logged out',
  };
}

async logoutAll(userId: string) {
  await this.sessionsService.revokeAllSessions(userId);

  return {
    message: 'All sessions successfully terminated',
  };
}

async getProfile(userId: string) {
  const user = await this.usersService.findById(userId);

  if (!user) {
    throw new UnauthorizedException('User not found');
  }

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    emailVerifiedAt: user.emailVerifiedAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

async getSessions(userId: string) {
  return this.sessionsService.getUserSessions(userId);
}

async revokeSession(userId: string, sessionId: string) {
  const result = await this.sessionsService.revokeSessionById(
    userId,
    sessionId,
  );

  if (!result.success) {
    throw new UnauthorizedException('Session not found');
  }

  return {
    message: 'Session successfully terminated',
  };
}

}