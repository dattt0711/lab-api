export class TaskDto {
  excel_row: number;
  parent: string;
  summary: string;
  description: string;
  issueType: string;
  typeOfWork: string;
  product: string;
  assignee: string;
  reporter: string;
  components: string;
  originalEstimate: string;
  remainingEstimate: string;
  plannedStart: string;
  dueDate: string;
  labels: string;
}

export class UploadResponseDto {
  message: string;
  tasks: TaskDto[];
}
