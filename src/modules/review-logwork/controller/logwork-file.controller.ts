import {
    Controller,
    Post,
    Get,
    Param,
    Logger,
    UseInterceptors,
    UploadedFile,
    BadRequestException,
    NotFoundException,
    Body
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { storage } from '../../../configs/upload.config';
import * as XLSX from 'xlsx';
import { TaskDto } from '../dto/task.dto';
import { ResponseUtil, BaseResponse } from '../../../utils/response.util';
import { ReviewFileService } from '../service/review-file.service';
import { TaskService } from '../service/task.service';
import { ReviewFile, ReviewFileDocument } from '../schema/review-file.schema';
import { Task } from '../schema/task.schema';
import { QueueService } from '../../queue/queue.service';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody, ApiParam } from '@nestjs/swagger';

@ApiTags('Logwork File')
@Controller('logwork/file')
export class LogWorkFileController {
    private readonly logger = new Logger(LogWorkFileController.name);
    constructor(
        private readonly reviewFileService: ReviewFileService,
        private readonly taskService: TaskService,
        private readonly queueService: QueueService
    ) {}

    @Get(':id')
    @ApiOperation({ summary: 'Get review file by ID' })
    @ApiParam({ name: 'id', description: 'Review file ID' })
    @ApiResponse({ status: 200, description: 'The review file has been found successfully' })
    @ApiResponse({ status: 404, description: 'Review file not found' })
    async getFile(@Param('id') id: string): Promise<BaseResponse<ReviewFileDocument>> {
        const file = await this.reviewFileService.findById(id);
        if (!file) {
            throw new NotFoundException(`Review file with id ${id} not found`);
        }
        return ResponseUtil.success(file, 'Review file found');
    }

    @Post(':id/process')
    @ApiOperation({ summary: 'Process a review file' })
    @ApiParam({ name: 'id', description: 'Review file ID' })
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          parent: { type: 'string', description: 'Parent task ID', example: 'TASK-123' },
          assignee: { type: 'string', description: 'Assignee username', example: 'john.doe' },
          month: { type: 'number', description: 'Month number (1-12)', example: 10 }
        },
        required: ['parent', 'assignee', 'month']
      }
    })
    @ApiResponse({ status: 200, description: 'The file has been processed successfully' })
    @ApiResponse({ status: 400, description: 'Invalid input parameters' })
    @ApiResponse({ status: 404, description: 'Review file not found' })
    async processFile(
        @Param('id') id: string,
        @Body('parent') parent: string,
        @Body('assignee') assignee: string,
        @Body('month') month: number
    ): Promise<BaseResponse<{ jobId: string }>> {
        // Find the file
        const file = await this.reviewFileService.findById(id);
        if (!file) {
            throw new NotFoundException(`Review file with id ${id} not found`);
        }

        if (!parent) {
            throw new BadRequestException('Parent is required for processing');
        }

        if (!assignee) {
            throw new BadRequestException('Assignee is required for processing');
        }

        if (!month || month < 1 || month > 12) {
            throw new BadRequestException('Month must be a number between 1 and 12');
        }

        try {
            // Add job to queue with parent, assignee, and month information
            const job = await this.queueService.addReviewFileJob(file, parent, assignee, month);
            
            if (!job?.id) {
                throw new Error('Failed to create job - no job ID returned');
            }
            
            this.logger.log(`Added review file processing job ${job.id} for file ${file.file_name}`);
            
            return ResponseUtil.success(
                { jobId: job.id },
                `Processing job created for file ${file.file_name}`
            );
        } catch (error) {
            this.logger.error(`Error creating processing job: ${error.message}`, error.stack);
            throw error;
        }
    }
    @Post('upload')
    @ApiOperation({ summary: 'Upload an Excel file for review' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          file: {
            type: 'string',
            format: 'binary',
            description: 'Excel file to upload'
          }
        }
      }
    })
    @ApiResponse({ status: 201, description: 'The file has been uploaded successfully' })
    @ApiResponse({ status: 400, description: 'Invalid file or file format' })
    @UseInterceptors(FileInterceptor('file', { storage }))
    async uploadFile(@UploadedFile() file: Express.Multer.File): Promise<BaseResponse<{
        reviewFile: ReviewFile;
        tasks: Task[];
        totalTasks: number;
    }>> {
        if (!file) {
            return ResponseUtil.error('No file uploaded');
        }

        try {
            // Read the workbook
            const workbook = XLSX.readFile(file.path);
            
            // Find PG-Tasks sheet
            const worksheet = workbook.Sheets['PG-Tasks'];
            if (!worksheet) {
                throw new BadRequestException('PG-Tasks sheet not found in the workbook');
            }

            // Convert to array format with headers as A1 notation
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 'A' });
            Logger.log(`Parsed ${jsonData.length} rows from PG-Tasks sheet`);
            
            // Remove header row (first row)
            const dataRows = jsonData.slice(2);
            
            // Map the data to TaskDto using column letters
            // Create review file record
            const reviewFile = await this.reviewFileService.create({
                file_name: file.originalname,
                file_url: file.path
            } as ReviewFile);

            // Map and create tasks with review_file_id and Excel row number
            const taskData = dataRows.map((row: any, index: number) => ({
                review_file_id: reviewFile._id,
                excel_row: index + 3, // +2 because: +1 for 0-based index and +1 for header row
                parent: row['B'] || '',          // Parent
                summary: row['C'] || '',         // Summary
                description: row['D'] || '',     // Description
                issue_type: row['E'] || '',       // Issue Type
                type_of_work: row['F'] || '',      // Type Of Work
                product: row['G'] || '',         // Product
                assignee: row['H'] || '',        // Assignee
                reporter: row['I'] || '',        // Reporter
                components: row['J'] || '',      // Component/s
                original_estimate: row['K'] || '', // Original Estimate
                remaining_estimate: row['L'] || '', // Remaining Estimate
                planned_start: row['M'] || '',    // Planned Start
                due_date: row['N'] || '',         // Due Date
                labels: row['O'] || '',          // Labels
                note: row['P'] || ''             // Note
            }));

            // Create tasks in bulk
            const tasks = await this.taskService.createManyTasks(taskData);

            return ResponseUtil.success({
                reviewFile,
                tasks,
                totalTasks: tasks.length
            }, 'File processed and tasks created successfully');
        } catch (error) {
            this.logger.error(`Error processing file: ${error.message}`);
            return ResponseUtil.error(`Error processing file: ${error.message}`, error);
        }
    }
}
