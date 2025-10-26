import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LogWorkFileController } from './controller/logwork-file.controller';
import { ReviewFileService } from './service/review-file.service';
import { TaskService } from './service/task.service';
import { COLLECTIONS } from './schema/constants';
import { ReviewFileSchema } from './schema/review-file.schema';
import { TaskSchema } from './schema/task.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: COLLECTIONS.REVIEW_FILES, schema: ReviewFileSchema },
      { name: COLLECTIONS.TASKS, schema: TaskSchema }
    ]),
  ],
  controllers: [
    LogWorkFileController,
  ],
  providers: [
    ReviewFileService,
    TaskService
  ],
  exports: [ReviewFileService, TaskService] // Export services if needed in other modules
})
export class ReviewLogWorkModule {}

