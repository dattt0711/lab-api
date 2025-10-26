import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { BaseService } from './base.service';
import { Task, TaskDocument } from '../schema/task.schema';
import { COLLECTIONS } from '../schema/constants';
import { toObjectId } from 'src/utils/utils';

@Injectable()
export class TaskService extends BaseService<TaskDocument> {
    constructor(
        @InjectModel(COLLECTIONS.TASKS)
        private taskModel: Model<TaskDocument>
    ) {
        super(taskModel);
    }

    // Add custom methods specific to Task here
    async findByReviewFileId(reviewFileId: string | Types.ObjectId): Promise<TaskDocument[]> {
        return this.taskModel
            .find({ review_file_id: toObjectId(reviewFileId) })
            .sort({ created_at: -1 })
            .exec();
    }

    async createManyTasks(tasks: Partial<Task>[]): Promise<TaskDocument[]> {
        return this.taskModel.insertMany(tasks) as Promise<TaskDocument[]>;
    }

    async deleteByReviewFileId(reviewFileId: string | Types.ObjectId): Promise<void> {
        await this.taskModel.deleteMany({ review_file_id: toObjectId(reviewFileId)}).exec();
    }
}
