import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { ExpressAdapter } from '@bull-board/express';
import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { Queue } from 'bullmq';
import { join } from 'path';
import { QUEUE_NAMES } from './queue.constants';
import { ReviewFileProcessor } from './processors/review-file.processor';
import { QueueService } from './queue.service';
import { TaskService } from '../review-logwork/service/task.service';
import { ReviewFileService } from '../review-logwork/service/review-file.service';
import { MongooseModule } from '@nestjs/mongoose';
import { COLLECTIONS } from '../review-logwork/schema/constants';
import { ReviewFileSchema } from '../review-logwork/schema/review-file.schema';
import { TaskSchema } from '../review-logwork/schema/task.schema';

@Global()
@Module({
    imports: [
        MongooseModule.forFeature([
            { name: COLLECTIONS.REVIEW_FILES, schema: ReviewFileSchema },
            { name: COLLECTIONS.TASKS, schema: TaskSchema }
        ]),
        ConfigModule,
        BullModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                connection: {
                    host: configService.get('REDIS_HOST', 'localhost'),
                    port: configService.get('REDIS_PORT', 6379),
                },
                defaultJobOptions: {
                    attempts: 3,
                    backoff: {
                        type: 'exponential',
                        delay: 1000,
                    },
                    removeOnComplete: true,
                },
            }),
            inject: [ConfigService],
        }),
        BullModule.registerQueue({
            name: QUEUE_NAMES.REVIEW_FILE_PROCESS,
        }),
    ],
    providers: [
        QueueService,
        ReviewFileService,
        TaskService,
        ReviewFileProcessor,
        {
            provide: 'BullBoard',
            useFactory: async (configService: ConfigService) => {
                try {
                    const serverAdapter = new ExpressAdapter();
                    serverAdapter.setBasePath('/queues');

                    // Create queue with connection settings
                    const reviewFileQueue = new Queue(QUEUE_NAMES.REVIEW_FILE_PROCESS, {
                        connection: {
                            host: configService.get('REDIS_HOST', 'localhost'),
                            port: configService.get<number>('REDIS_PORT', 6379),
                        }
                    });

                    // Create the board
                    const { addQueue, removeQueue, setQueues, replaceQueues } = createBullBoard({
                        queues: [new BullMQAdapter(reviewFileQueue)],
                        serverAdapter
                    });

                    return {
                        serverAdapter,
                        addQueue,
                        removeQueue,
                        setQueues,
                        replaceQueues
                    };
                } catch (error) {
                    console.error('Error initializing BullBoard:', error);
                    throw error;
                }
            },
            inject: [ConfigService]
        }
    ],
    exports: [
        QueueService,
        'BullBoard'
    ]
})
export class QueueModule {}
