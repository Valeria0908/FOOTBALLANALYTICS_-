import {
  Body,
  Controller,
  Post,
  Get,
  Res,
  Req,
  UnauthorizedException,
  UseGuards,
  Delete,
  Param,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { VerifyEmailDto } from './dto/verify-email.dto.js';
import { ResendVerificationDto } from './dto/resend-verification.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { AccessTokenGuard } from './guards/access-token.guard.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { Roles } from './decorators/roles.decorator.js';
import { RolesGuard } from './guards/roles.guard.js';

interface AuthenticatedRequest extends Request {
  user: {
    sub: string;
    role: string;
  };
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.login(
      loginDto.email,
      loginDto.password,
    );

    response.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/api/v1/auth',
      expires: result.expiresAt,
    });

    return {
      accessToken: result.accessToken,
      user: result.user,
    };
  }

  @Post('verify-email')
  verifyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto.token);
  }

  @Post('resend-verification')
  resendVerification(@Body() dto: ResendVerificationDto) {
    return this.authService.resendVerification(dto.email);
  }

  @Post('refresh')
async refresh(
  @Req() request: Request,
  @Res({ passthrough: true }) response: Response,
) {
  const refreshToken = request.cookies?.refreshToken;

  if (!refreshToken) {
    throw new UnauthorizedException('Refresh token is missing');
  }

  const result = await this.authService.refresh(refreshToken);

  response.cookie('refreshToken', result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/v1/auth',
    expires: result.expiresAt,
  });

  return {
    accessToken: result.accessToken,
  };
}

@Post('logout')
async logout(
  @Req() request: Request,
  @Res({ passthrough: true }) response: Response,
) {
  const refreshToken = request.cookies?.refreshToken;

  if (refreshToken) {
    await this.authService.logout(refreshToken);
  }

  response.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/v1/auth',
  });

  return {
    message: 'Successfully logged out',
  };
}

@Post('logout-all')
@UseGuards(AccessTokenGuard)
async logoutAll(
  @Req() request: AuthenticatedRequest,
  @Res({ passthrough: true }) response: Response,
) {
  await this.authService.logoutAll(request.user.sub);

  response.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/v1/auth',
  });

  return {
    message: 'Successfully logged out from all sessions',
  };
}

@Get('me')
@UseGuards(AccessTokenGuard)
async getProfile(@Req() request: AuthenticatedRequest) {
  return this.authService.getProfile(request.user.sub);
}

@Get('sessions')
@UseGuards(AccessTokenGuard)
async getSessions(@Req() request: AuthenticatedRequest) {
  return this.authService.getSessions(request.user.sub);
}

@Delete('sessions/:id')
@UseGuards(AccessTokenGuard)
async revokeSession(
  @Req() request: AuthenticatedRequest,
  @Param('id') sessionId: string,
) {
  return this.authService.revokeSession(
    request.user.sub,
    sessionId,
  );
}

@Post('forgot-password')
async forgotPassword(@Body() dto: ForgotPasswordDto) {
  return this.authService.forgotPassword(dto.email);
}

@Post('reset-password')
async resetPassword(@Body() dto: ResetPasswordDto) {
  return this.authService.resetPassword(
    dto.token,
    dto.newPassword,
  );
}

@Get('admin')
@UseGuards(AccessTokenGuard, RolesGuard)
@Roles('ADMIN')
adminOnly() {
  return {
    message: 'Доступ дозволено. Ви адміністратор.',
  };
}

}