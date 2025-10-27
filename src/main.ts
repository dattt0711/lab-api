// src/main.ts
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  dotenv.config(); // Load .env variables

  const app = await NestFactory.create(AppModule);

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Lab API Documentation')
    .setDescription('API documentation for the Lab project')
    .setVersion('1.0')
    .addTag('logwork')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('documents', app, document);
  
  // Expose swagger json
  app.use('/documents-json', (req, res) => {
    res.json(document);
  });

  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE,PATCH',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true, // ensures data types match your DTOs
    }),
  );

  // Setup Bull Board UI after all modules are initialized
  try {
    const bullBoard = await app.resolve('BullBoard');
    app.use('/queues', bullBoard.serverAdapter.getRouter());
  } catch (error) {
    console.error('Error setting up BullBoard:', error.message);
  }

  await app.listen(3005);
  console.log(`🚀 Application is running on: http://localhost:3005`);
}
bootstrap();
