import { Injectable, Logger } from '@nestjs/common';
import { Processor, InjectQueue, OnWorkerEvent, WorkerHost } from '@nestjs/bullmq';
import { Job, Queue } from 'bullmq';
import { QUEUE_NAMES } from '../queue.constants';
import { ReviewFileService } from '../../review-logwork/service/review-file.service';
import { TaskService } from '../../review-logwork/service/task.service';
import { REVIEW_STATUS } from '../../review-logwork/constants/review-status.constants';
import { TaskDocument } from '../../review-logwork/schema/task.schema';

const logger = new Logger('ReviewFileProcessor');

interface ValidationResult {
    isValid: boolean;
    errors: Record<string, string>;
}

interface JobResult {
    success: boolean;
    jobId: string;
    reviewFileId: string;
    fileName: string;
}

@Injectable()
@Processor(QUEUE_NAMES.REVIEW_FILE_PROCESS)
export class ReviewFileProcessor extends WorkerHost {
    private readonly REQUIRED_FIELDS = {
        parent: 'Parent is required',
        summary: 'Summary is required',
        description: 'Description is required',
        issue_type: 'Issue Type is required',
        type_of_work: 'Type of Work is required',
        product: 'Product is required',
        assignee: 'Assignee is required',
        reporter: 'Reporter is required',
        components: 'Components is required',
        original_estimate: 'Original Estimate is required',
        remaining_estimate: 'Remaining Estimate is required',
        planned_start: 'Planned Start is required',
        due_date: 'Due Date is required',
        labels: 'Labels is required'
    };

    constructor(
        private readonly reviewFileService: ReviewFileService,
        private readonly taskService: TaskService,
        @InjectQueue(QUEUE_NAMES.REVIEW_FILE_PROCESS) private reviewFileQueue: Queue
    ) {
        super();
    }

    private combineErrors(...errorObjects: Record<string, string>[]): Record<string, string> {
        const combined: Record<string, string> = {};
        const allRows = new Set(errorObjects.flatMap(obj => Object.keys(obj)));
        
        allRows.forEach(row => {
            const messages = errorObjects
                .map(obj => obj[row])
                .filter(msg => msg)
                .join(' | ');
                
            if (messages) {
                combined[row] = messages;
            }
        });
        
        return combined;
    }

    private validateTasks(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        tasks.forEach(task => {
            const rowErrors: string[] = [];

            for (const [field, errorMessage] of Object.entries(this.REQUIRED_FIELDS)) {
                const value = task[field];
                if (value === undefined || value === null || value.toString().trim() === '') {
                    rowErrors.push(`${field}: ${errorMessage}`);
                }
            }

            if (rowErrors.length > 0) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = rowErrors.join('; ');
            }
        });

        return result;
    }

    private validateParentTasks(tasks: TaskDocument[], expectedParent: string): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        tasks.forEach(task => {
            if (task.parent !== expectedParent) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid parent value. Expected: "${expectedParent}", Actual: "${task.parent}"`;
            }
        });

        return result;
    }

    private validateSummaryTasks(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // Check for duplicate summaries
        const summaryMap = new Map<string, TaskDocument[]>();
        tasks.forEach(task => {
            const summary = task.summary.trim();
            if (!summaryMap.has(summary)) {
                summaryMap.set(summary, [task]);
            } else {
                summaryMap.get(summary)?.push(task);
            }
        });

        // Report duplicate summaries
        summaryMap.forEach((tasksWithSummary, summary) => {
            if (tasksWithSummary.length > 1) {
                const rowNumbers = tasksWithSummary.map(t => t.excel_row);
                rowNumbers.forEach(row => {
                    result.isValid = false;
                    result.errors[row.toString()] = 
                        `Duplicate summary '${summary}' found in rows: ${rowNumbers.join(', ')}`;
                });
            }
        });

        // Validate summary format and characters
        const validCharactersRegex = /^[a-zA-Z0-9\s\-_\[\],.:]+$/;
        tasks.forEach(task => {
            const summary = task.summary.trim();
            if (!validCharactersRegex.test(summary)) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    'Invalid characters in summary. Only letters, numbers, spaces, hyphens, underscores, brackets, commas, dots, and colons are allowed';
            }
        });

        // Validate project name format [project_name]
        const projectNameRegex = /^\[([^\]]+)\]/;
        tasks.forEach(task => {
            const summary = task.summary.trim();
            if (!projectNameRegex.test(summary)) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    'Missing project name in summary. Format should start with [project_name]';
            }
        });

        return result;
    }

    private validateComponentAndLabels(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        const VALID_COMPONENTS = ['Investigate', 'Implementation'];
        const INVESTIGATE_LABEL_PATTERNS = [
            /^Investigate_\d+$/,
            /^Review_\d+$/,
            /^Study_\d+$/,
            /^Quality_Issue$/,
            /^Support_\d+$/,
            /^FreeTest_\d+$/
        ];
        const IMPLEMENTATION_LABEL_PATTERNS = [
            /^Create_\d+$/,
            /^Fixbug_\d+$/,
            /^DoTest_\d+$/
        ];

        tasks.forEach(task => {
            const rowErrors: string[] = [];
            const components = task.components;
            const labels = task.labels;

            const isValidComponent = VALID_COMPONENTS.includes(components);
            if(!isValidComponent) {
                rowErrors.push(`Invalid component. Must be one of: ${VALID_COMPONENTS.join(', ')}`);
            }

            const isInvestigate = components.includes('Investigate');
            const isImplementation = components.includes('Implementation');

            if(isInvestigate) {
                const isValidLabelInvestigate = INVESTIGATE_LABEL_PATTERNS.some(pattern => pattern.test(labels));
                if (!isValidLabelInvestigate) {
                    rowErrors.push('Invalid label for Investigate component. Must match one of these patterns: Investigate_[level], Review_[level], Study_[level], Quality_Issue, Support_[level], FreeTest_[level]');
                }
            }
            if(isImplementation) {
                const isValidLabelImplementation = IMPLEMENTATION_LABEL_PATTERNS.some(pattern => pattern.test(labels));
                if (!isValidLabelImplementation) {
                    rowErrors.push('Invalid label for Implementation component. Must match one of these patterns: Create_[level], Fixbug_[level], DoTest_[level]');
                }
            }

            if (rowErrors.length > 0) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = rowErrors.join('; ');
            }
        });

        return result;
    }

    private validateTypeOfWork(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // all type of work value must be "Create"
        tasks.forEach(task => {
            if (task.type_of_work !== 'Create') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Type of Work. Expected: "Create", Actual: "${task.type_of_work}"`;
            }
        });

        return result;
    }

    private validateProduct(tasks: TaskDocument[], month: number): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        const expectedProduct = `Source code T${month}`;
        tasks.forEach(task => {
            if (task.product !== expectedProduct) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid product value. Expected: "${expectedProduct}", Actual: "${task.product}"`;
            }
        });

        return result;
    }

    private validateAssignee(tasks: TaskDocument[], expectedAssignee: string): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        tasks.forEach(task => {
            if (task.assignee !== expectedAssignee) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid assignee value. Expected: "${expectedAssignee}", Actual: "${task.assignee}"`;
            }
        });

        return result;
    }

    private validateIssueType(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // task.issue_type -> must be "Sub-task" or "CR"
        // if issue_type = "CR", then parent must be empty
        tasks.forEach(task => {
            if (task.issue_type !== 'Sub-task' && task.issue_type !== 'CR') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Issue Type. Expected: "Sub-task" or "CR", Actual: "${task.issue_type}"`;
            }
            if (task.issue_type === 'CR' && task.parent.trim() !== '') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    'For Issue Type "CR", Parent field must be empty';
            }
        });
        return result;
    }

    private validateOrignalEstimateAndRemainingEstimate(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // original_estimate and remaining_estimate validation logic here
        // task.original_estimate and task.remaining_estimate must be equal 4
        tasks.forEach(task => {
            if (task.original_estimate !== '4') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Original Estimate. Expected: "4", Actual: "${task.original_estimate}"`;
            }
            if (task.remaining_estimate !== '4') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Remaining Estimate. Expected: "4", Actual: "${task.remaining_estimate}"`;
            }
        });
        return result;
    }

    private validatePlannedAndDueDate(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // Convert Excel numeric date to YYYY-MM-DD format
        const convertExcelDateToString = (excelDate: number | string): string => {
            // Convert to number if it's a string
            const dateNum = typeof excelDate === 'string' ? parseInt(excelDate, 10) : excelDate;
            
            // Excel dates are number of days since January 1, 1900
            // JavaScript dates are milliseconds since January 1, 1970
            // Need to adjust for Excel's incorrect assumption that 1900 was a leap year
            const date = new Date((dateNum - 25569) * 86400 * 1000);
            
            // Format to YYYY-MM-DD
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            
            return `${year}-${month}-${day}`;
        };

        // planned_start and due_date must be valid dates in YYYY-MM-DD format
        // and due_date must be after planned_start and maximum of due_date - planned_start = 1
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        tasks.forEach(task => {
            const plannedStart = convertExcelDateToString(task.planned_start);
            const dueDate = convertExcelDateToString(task.due_date);

            Logger.log(`Validating Planned Start: ${plannedStart}, Due Date: ${dueDate} for row ${task.excel_row}`);

            if (!dateRegex.test(plannedStart)) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Planned Start date format. Expected format: "YYYY-MM-DD", Actual: "${plannedStart}"`;
            }

            if (!dateRegex.test(dueDate)) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Invalid Due Date format. Expected format: "YYYY-MM-DD", Actual: "${dueDate}"`;
            }

            const plannedDateObj = new Date(plannedStart);
            const dueDateObj = new Date(dueDate);
            const timeDiff = dueDateObj.getTime() - plannedDateObj.getTime();
            const dayDiff = timeDiff / (1000 * 3600 * 24);

            if (dayDiff < 0) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Due Date must be after Planned Start date. Planned Start: "${plannedStart}", Due Date: "${dueDate}"`;
            } else if (dayDiff > 1) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `The difference between Due Date and Planned Start must not exceed 1 day. Planned Start: "${plannedStart}", Due Date: "${dueDate}"`;
            }
        });
        return result;
    }

    private validateNote(tasks: TaskDocument[]): ValidationResult {
        const result = {
            isValid: true,
            errors: {} as Record<string, string>
        };

        // task.note must be not empty
        // if task is implementation then task.note must contain https://konygitlab.madp.tm.softbank.jp/ 
        // const isImplementation = components.includes('Implementation');
        tasks.forEach(task => {
            if (!task.note || task.note.trim() === '') {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Note field must not be empty.`;
            }

            // If task is implementation then task.note must contain https://konygitlab.madp.tm.softbank.jp/
            const isImplementation = task.components.includes('Implementation');
            if (isImplementation && !task.note.includes('https://konygitlab.madp.tm.softbank.jp/')) {
                result.isValid = false;
                result.errors[task.excel_row.toString()] = 
                    `Note field must contain "https://konygitlab.madp.tm.softbank.jp/" for implementation tasks.`;
            }
        });
        
        return result;
    }
    
    public async process(job: Job): Promise<JobResult> {
        try {
            logger.log(`Started processing review file job ${job.id}`);
            await job.updateProgress(0);

            const { reviewFileId, filePath, parent, assignee, month } = job.data;

            if (!reviewFileId) {
                throw new Error('Review file ID is required');
            }

            if (!parent) {
                throw new Error('Parent value is required for validation');
            }

            if (!assignee) {
                throw new Error('Assignee value is required for validation');
            }

            if (!month || month < 1 || month > 12) {
                throw new Error('Month must be a number between 1 and 12');
            }

            const reviewFile = await this.reviewFileService.findById(reviewFileId);
            if (!reviewFile) {
                throw new Error(`Review file with id ${reviewFileId} not found`);
            }

            await job.updateProgress(25);

            const tasks = await this.taskService.findByReviewFileId(reviewFileId);
            if (!tasks?.length) {
                throw new Error(`No tasks found for review file ${reviewFileId}`);
            }

            logger.log(`Found ${tasks.length} tasks for review file ${reviewFileId}`);
            await job.updateProgress(35);

            // Run all validations
            const parentResult = this.validateParentTasks(tasks, parent);
            const requiredFieldsResult = this.validateTasks(tasks);
            const summaryResult = this.validateSummaryTasks(tasks);
            const componentAndLabelsResult = this.validateComponentAndLabels(tasks);
            const typeOfWorkResult = this.validateTypeOfWork(tasks);    
            const assigneeResult = this.validateAssignee(tasks, assignee);
            const productResult = this.validateProduct(tasks, month);
            const issueTypeResult = this.validateIssueType(tasks);
            const originalEstimateAndRemainingEstimateResult = this.validateOrignalEstimateAndRemainingEstimate(tasks);
            const plannedAndDueDateResult = this.validatePlannedAndDueDate(tasks);
            const noteResult = this.validateNote(tasks);

            await job.updateProgress(75);
            // Combine validation results
            const isValid = parentResult.isValid &&
                requiredFieldsResult.isValid &&
                summaryResult.isValid &&
                componentAndLabelsResult.isValid &&
                issueTypeResult.isValid &&
                typeOfWorkResult.isValid &&
                productResult.isValid &&
                originalEstimateAndRemainingEstimateResult.isValid &&
                plannedAndDueDateResult.isValid &&
                noteResult.isValid &&
                assigneeResult.isValid;

            const errors = this.combineErrors(
                parentResult.errors,
                requiredFieldsResult.errors,
                summaryResult.errors,
                componentAndLabelsResult.errors,
                typeOfWorkResult.errors,
                assigneeResult.errors,
                issueTypeResult.errors,
                productResult.errors,
                originalEstimateAndRemainingEstimateResult.errors,
                plannedAndDueDateResult.errors,
                noteResult.errors
            );

            // Log validation results
            logger.log({
                message: 'Task validation results',
                jobId: job.id,
                reviewFileId: reviewFileId,
                fileName: reviewFile.file_name,
                totalTasks: tasks.length,
                isValid: isValid,
                totalErrors: Object.keys(errors).length,
                errors: errors,
                timestamp: new Date().toISOString()
            });

            await job.updateProgress(100);

            // Update review file status based on validation
            await this.reviewFileService.updateStatus(
                reviewFileId,
                isValid ? REVIEW_STATUS.PASSED : REVIEW_STATUS.FAILED,
                isValid ? null : { validationErrors: errors }
            );

            logger.log(`Job ${job.id} completed with validation ${isValid ? 'success' : 'failure'}`);

            return {
                success: isValid,
                jobId: job.id || "",
                reviewFileId: reviewFileId,
                fileName: reviewFile.file_name
            };

        } catch (error) {
            const errorDetails = {
                message: error instanceof Error ? error.message : String(error),
                timestamp: new Date().toISOString(),
                jobId: job.id,
                data: job.data
            };

            logger.error(`Error processing review file job ${job.id}`, errorDetails);

            await this.reviewFileService.updateStatus(
                job.data.reviewFileId,
                REVIEW_STATUS.FAILED,
                errorDetails
            );

            throw error;
        }
    }

    @OnWorkerEvent('completed')
    onCompleted(job: Job<any>, result: any): void {
        logger.log({
            message: 'Job completed',
            jobId: job.id,
            result,
            attempts: job.attemptsMade,
            duration: job.processedOn ? Date.now() - job.processedOn : undefined,
            timestamp: new Date().toISOString()
        });
    }

    @OnWorkerEvent('failed')
    onFailed(job: Job<any>, error: Error): void {
        logger.error({
            message: 'Job failed',
            jobId: job.id,
            error: error.message,
            stack: error.stack,
            attempts: job.attemptsMade,
            data: job.data,
            duration: job.processedOn ? Date.now() - job.processedOn : undefined,
            timestamp: new Date().toISOString()
        });
    }

    @OnWorkerEvent('stalled')
    onStalled(job: Job<any>): void {
        logger.warn({
            message: 'Job stalled',
            jobId: job.id,
            data: job.data,
            attempts: job.attemptsMade,
            timestamp: new Date().toISOString()
        });
    }
}
