import { ApiProperty } from '@nestjs/swagger';

export class TaskDto {
  @ApiProperty({ description: 'Excel row number' })
  excel_row: number;

  @ApiProperty({ description: 'Parent task identifier' })
  parent: string;

  @ApiProperty({ description: 'Task summary' })
  summary: string;

  @ApiProperty({ description: 'Task description' })
  description: string;

  @ApiProperty({ description: 'Issue type' })
  issueType: string;

  @ApiProperty({ description: 'Type of work' })
  typeOfWork: string;

  @ApiProperty({ description: 'Product name' })
  product: string;

  @ApiProperty({ description: 'Task assignee' })
  assignee: string;

  @ApiProperty({ description: 'Task reporter' })
  reporter: string;

  @ApiProperty({ description: 'Task components' })
  components: string;

  @ApiProperty({ description: 'Original time estimate' })
  originalEstimate: string;

  @ApiProperty({ description: 'Remaining time estimate' })
  remainingEstimate: string;

  @ApiProperty({ description: 'Planned start date' })
  plannedStart: string;

  @ApiProperty({ description: 'Due date' })
  dueDate: string;

  @ApiProperty({ description: 'Task labels' })
  labels: string;

  @ApiProperty({ description: 'Additional notes or comments', required: false })
  note: string;
}

export class UploadResponseDto {
  message: string;
  tasks: TaskDto[];
}
