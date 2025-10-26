import { Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import moment from 'moment';

export abstract class BaseSchema {
  @Prop({
    type: Date,
    default: () => moment().toDate(),
  })
  created_at: Date;

  @Prop({
    type: Date,
    default: () => moment().toDate(),
  })
  updated_at: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: false })
  created_by?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: false })
  updated_by?: Types.ObjectId;

  @Prop({ default: false })
  is_deleted: boolean;
}
