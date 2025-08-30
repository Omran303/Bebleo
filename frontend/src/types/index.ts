// User types
export interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
}

// Book types
export interface Book {
  id: string;
  user_id: string;
  title: string;
  author: string;
  isbn?: string;
  description?: string;
  cover_image_url?: string;
  status: BookStatus;
  started_at?: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

export enum BookStatus {
  TO_READ = 'to-read',
  READING = 'reading',
  COMPLETED = 'completed'
}

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn?: string;
  description?: string;
  cover_image_url?: string;
  status?: BookStatus;
  started_at?: string;
  completed_at?: string;
}

export interface UpdateBookRequest {
  title?: string;
  author?: string;
  isbn?: string;
  description?: string;
  cover_image_url?: string;
  status?: BookStatus;
  started_at?: string;
  completed_at?: string;
}

// Note types
export interface Note {
  id: string;
  book_id: string;
  user_id: string;
  title: string;
  content: string;
  page_number?: number;
  chapter?: string;
  tags?: string[];
  created_at: string;
  updated_at: string;
}

export interface CreateNoteRequest {
  title: string;
  content: string;
  page_number?: number;
  chapter?: string;
  tags?: string[];
}

export interface UpdateNoteRequest {
  title?: string;
  content?: string;
  page_number?: number;
  chapter?: string;
  tags?: string[];
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Query parameters
export interface BookQueryParams {
  page?: number;
  limit?: number;
  status?: BookStatus;
  search?: string;
  sortBy?: 'title' | 'author' | 'created_at' | 'updated_at';
  sortOrder?: 'asc' | 'desc';
}

export interface NoteQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string;
  sortBy?: 'title' | 'created_at' | 'updated_at';
  sortOrder?: 'asc' | 'desc';
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface BookForm {
  title: string;
  author: string;
  isbn: string;
  description: string;
  cover_image_url: string;
  status: BookStatus;
  started_at: string;
  completed_at: string;
}

export interface NoteForm {
  title: string;
  content: string;
  page_number: string;
  chapter: string;
  tags: string;
}

// UI types
export interface SelectOption {
  value: string;
  label: string;
}

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

// Error types
export interface FormError {
  field: string;
  message: string;
}

// Statistics types
export interface BookStats {
  total_books: number;
  to_read: number;
  reading: number;
  completed: number;
  total_notes: number;
}
