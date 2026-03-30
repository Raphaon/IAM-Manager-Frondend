export interface ApiError {
  status: number;
  message: string;
  details?: unknown;
  validationErrors?: Record<string, string[]>;
}