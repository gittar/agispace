import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Einheitliches Validieren aller eingehenden DTOs.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // SPA (Vite-Dev-Server) darf auf die API zugreifen.
  app.enableCors();

  // OpenAPI-Dokument (ADR-001: API-Spezifikation im Backend gepflegt).
  const config = new DocumentBuilder()
    .setTitle('Calvin Booking Service')
    .setDescription('REST API für die Raumbuchung bei INNOQ')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ? Number(process.env.PORT) : 3000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(
    `Calvin Booking Service läuft auf http://localhost:${port} (OpenAPI: /api)`,
  );
}

void bootstrap();
