import { INestApplication, ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from '../exception/http-exception.filter';

export function appConfig(app: INestApplication<any>) {
  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
}
