import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import { NestFactory, Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guards/auth/jwt-auth.guard';
import { AppModule } from './app/module/app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.set('trust proxy', 1);

  // Orígenes web permitidos. Las apps móviles nativas NO envían header Origin,
  // por eso se permite la ausencia de origin (usan Bearer token).
  const defaultOrigins = [
    'https://localhost:8080',
    'http://localhost:8080',
    'http://localhost:5174',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    'http://localhost:3001',
    'http://127.0.0.1:3001',
    'https://rusoit.vercel.app',
  ];
  const extraOrigins = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  const allowedOrigins = [...defaultOrigins, ...extraOrigins];

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origen no permitido por CORS: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Health check para Render (ruta de Express: no pasa por el JwtAuthGuard)
  expressApp.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use(cookieParser());

  // Refuerzo runtime además del APP_GUARD en AppModule
  app.useGlobalGuards(new JwtAuthGuard(app.get(Reflector)));

  const config = new DocumentBuilder()
    .setTitle('API Documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .addServer(process.env.PUBLIC_API_URL ?? 'http://localhost:3000')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`HTTP server running on http://localhost:${port}`);
}

bootstrap();
