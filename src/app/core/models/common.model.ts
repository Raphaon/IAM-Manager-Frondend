export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface SelectOption<T = string> {
  value: T;
  label: string;
}

export type KeyValueMap = Record<string, unknown>;