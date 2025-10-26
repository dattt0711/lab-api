import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseService } from './base.service';
import { ReviewFile, ReviewFileDocument } from '../schema/review-file.schema';
import { COLLECTIONS } from '../schema/constants';

@Injectable()
export class ReviewFileService extends BaseService<ReviewFileDocument> {
    constructor(
        @InjectModel(COLLECTIONS.REVIEW_FILES)
        private reviewFileModel: Model<ReviewFileDocument>
    ) {
        super(reviewFileModel);
    }

    // Add custom methods specific to ReviewFile here
    async findByFileName(fileName: string): Promise<ReviewFileDocument | null> {
        return this.reviewFileModel.findOne({ file_name: fileName }).exec();
    }

    async updateStatus(id: string, status: string, error: Record<string, any> | null = null): Promise<ReviewFileDocument | null> {
        return this.reviewFileModel.findByIdAndUpdate(
            id,
            { 
                $set: { 
                    status,
                    ...(error && { error })
                } 
            },
            { new: true }
        ).exec();
    }
}
