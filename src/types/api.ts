// Shared API response contracts — keeps all features consistent
export interface ApiResponse<T> {
  data: T;
}

export interface ApiListResponse<T> {
  data: T[];
  total?: number;
}

export interface ApiError {
  message: string;
  code?: string;
}
