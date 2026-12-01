export interface TodoDTO {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface AlbumDTO {
  id: number;
  userId: number;
  title: string;
}

export interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
}