export const REVIEW_STATUS = {
    REVIEWING: 'reviewing',
    PROCESSED: 'processed',
    PASSED: 'passed',
    FAILED: 'failed'
} as const;

export type ReviewStatus = typeof REVIEW_STATUS[keyof typeof REVIEW_STATUS];
