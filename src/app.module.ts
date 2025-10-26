import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ReviewLogWorkModule } from './modules/review-logwork/review-logwork.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ConfigModule } from '@nestjs/config';
import { QueueModule } from './modules/queue/queue.module';


@Module({
  controllers: [AppController],
  providers: [
  ],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads', // URL prefix
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://root:pass@localhost:27017/lab-db?authSource=admin'),
    ReviewLogWorkModule,
    QueueModule,
    EventEmitterModule.forRoot(),
  ],
})
export class AppModule {}
