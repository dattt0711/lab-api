import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseSchema } from './base.schema';
import { COLLECTIONS } from './constants';

export type TaskDocument = HydratedDocument<Task>;

@Schema({
    collection: COLLECTIONS.TASKS,
})
export class Task extends BaseSchema {
    @Prop({ type: Types.ObjectId, ref: COLLECTIONS.REVIEW_FILES, required: true })
    review_file_id: Types.ObjectId;

    @Prop({ required: true })
    excel_row: number;

    @Prop()
    parent: string;

    @Prop()
    summary: string;

    @Prop()
    description: string;

    @Prop()
    issue_type: string;

    @Prop()
    type_of_work: string;

    @Prop()
    product: string;

    @Prop()
    assignee: string;

    @Prop()
    reporter: string;

    @Prop()
    components: string;

    @Prop()
    original_estimate: string;

    @Prop()
    remaining_estimate: string;

    @Prop()
    planned_start: string;

    @Prop()
    due_date: string;

    @Prop()
    labels: string;

    @Prop()
    note: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
