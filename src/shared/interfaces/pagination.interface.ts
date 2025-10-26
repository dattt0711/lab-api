export interface PaginationResult<T> {
  data: T[];
  total: number | any;
  page: number;
  limit: number;
}
