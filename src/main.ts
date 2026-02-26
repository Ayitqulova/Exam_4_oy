import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path'; // Buni unutmang, papka yo'li uchun kerak

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true
  }));

  app.setGlobalPrefix("/api/v1");

  // --- STATIK RASMLAR UCHUN ---
  // Agar app.useStaticAssets ishlamasa, mana bu universal usul:
  (app as any).useStaticAssets(join(__dirname, '..', 'src/uploads'), {
    prefix: '/uploads/',
  });
  // ----------------------------

  const config = new DocumentBuilder()
    .setTitle(" Kino web-sayt")
    .addBearerAuth()
    .setDescription("kino sayt")
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("swagger", app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();