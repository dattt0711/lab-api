import { ReviewStatus } from '../constants/review-status.constants';

export class ReviewFileDto {
    file_url: string;
    file_name: string;
    status: ReviewStatus;
    error?: Record<string, any> | null;
}

export class CreateReviewFileDto {
    file_name: string;
    file_url: string;
}
