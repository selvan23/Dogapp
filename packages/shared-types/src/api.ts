export interface ApiResponse<T> {
  data: T;
  status: number;
  requestId?: string;
}

export interface AppError {
  code: string;
  message: string;
}
