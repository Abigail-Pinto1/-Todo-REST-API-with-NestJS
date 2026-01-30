import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //this validates the entire todo api
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //it removes all extra fields not needed
      forbidNonWhitelisted: true, //if there is any field which is unknown it throws an error
      transform: true, //it automatically changes types
    }),
  );

  //swagger setup
  const config = new DocumentBuilder()
    .setTitle('Todo Rest API')
    .setDescription('Todo API Connections')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); //tells swagger how to form the UI URLto the endpoints
  await app.listen(process.env.PORT ?? 3002);
}
bootstrap();
