import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const requiredVariables = [
      'DATABASE_URL',
      'JWT_ACCESS_SECRET',
      'JWT_ACCESS_EXPIRES_IN',
      'JWT_REFRESH_EXPIRES_IN',
      'FRONTEND_URL',
    ];

    for (const variable of requiredVariables) {
      if (!this.configService.get<string>(variable)) {
        throw new Error(`Missing required environment variable: ${variable}`);
      }
    }
  }

  getHello(): string {
    return 'Hello World!';
  }
}