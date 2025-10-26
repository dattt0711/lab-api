import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { QUEUE_NAMES, JOB_NAMES } from './queue.constants';
import { ReviewFileDocument } from '../review-logwork/schema/review-file.schema';

@Injectable()
export class QueueService {
    private readonly logger = new Logger(QueueService.name);

    constructor(
        @InjectQueue(QUEUE_NAMES.REVIEW_FILE_PROCESS)
        private readonly reviewFileQueue: Queue
    ) {}

    async addReviewFileJob(reviewFile: ReviewFileDocument, parent: string, assignee: string,
        month: number
    ) {
        try {
            const job = await this.reviewFileQueue.add(
                JOB_NAMES.PROCESS_REVIEW_FILE,
                {
                    reviewFileId: reviewFile._id,
                    filePath: reviewFile.file_url,
                    parent,
                    assignee,
                    month
                },
                {
                    attempts: 3,
                    backoff: {
                        type: 'exponential',
                        delay: 1000,
                    },
                    removeOnComplete: {
                        count: 100, // Keep last 100 completed jobs
                        age: 24 * 3600 // Keep completed jobs for 24 hours
                    },
                    removeOnFail: {
                        count: 100, // Keep last 100 failed jobs
                        age: 24 * 3600 // Keep failed jobs for 24 hours
                    }
                }
            );

            this.logger.log(`Added review file job ${job.id} for file ${reviewFile.file_name}`);
            return job;
        } catch (error) {
            this.logger.error(`Error adding review file job: ${error.message}`, error.stack);
            throw error;
        }
    }
}
