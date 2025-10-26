import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { BaseSchema } from './base.schema';
import { COLLECTIONS } from './constants';
import { REVIEW_STATUS, ReviewStatus } from '../constants/review-status.constants';

export type ReviewFileDocument = HydratedDocument<ReviewFile>;

@Schema({
    collection: COLLECTIONS.REVIEW_FILES,
})
export class ReviewFile extends BaseSchema {
    @Prop({ required: true })
    file_url: string;

    @Prop({ required: true })
    file_name: string;

    @Prop({ 
        type: String, 
        enum: Object.values(REVIEW_STATUS),
        default: REVIEW_STATUS.REVIEWING 
    })
    status: ReviewStatus;

    @Prop({ type: Object, default: null })
    error: Record<string, any> | null;
}

export const ReviewFileSchema = SchemaFactory.createForClass(ReviewFile);
