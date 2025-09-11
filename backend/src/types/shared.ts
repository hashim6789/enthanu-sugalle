export interface PaginatedData<T> {
  data: T[];
  total: number;
}

export interface ResponseDTO<T> {
  success: boolean;
  data: T | { error: string };
  statusCode?: number;
}
