import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsEnum,
  IsMongoId,
} from 'class-validator';

export class CommonStringField {
  @IsString()
  @IsNotEmpty()
  value: string;
}

export class OptionalStringField {
  @IsOptional()
  @IsString()
  value?: string;
}

export class MongoIdField {
  @IsMongoId()
  value: string;
}