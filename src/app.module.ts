/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodoModule } from './todo/todo.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    TodoModule, // Todo feature module
    ConfigModule.forRoot(), // Loads my .env variables
    MongooseModule.forRoot(process.env.MONGODB_URI || ''), // Connects NestJS to my MongoDB
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
