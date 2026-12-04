import { Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './infrastructure/config/user.module';
import { ArticleModule } from './infrastructure/config/article.module';
import { SecurityModule } from './infrastructure/config/security.module';
import { HealthController } from './infrastructure/entrypoint/rest/v1/controller/health.controller';
import { GlobalExceptionFilter } from './infrastructure/entrypoint/rest/v1/advice/global-exception.filter';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), SecurityModule, UserModule, ArticleModule],
  controllers: [HealthController],
  providers: [
    { provide: APP_PIPE, useValue: new ValidationPipe({ whitelist: true, transform: true }) },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
  ],
})
export class AppModule {}
