import { Request } from 'express';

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

// Request types with user context
export interface AuthenticatedRequest extends Request {
  user?: User;
}

// Query parameters
export interface BookQueryParams {
  page?: string;
  limit?: string;
  status?: BookStatus;
  search?: string;
  sortBy?: 'title' | 'author' | 'created_at' | 'updated_at';
  sortOrder?: 'asc' | 'desc';
}

export interface NoteQueryParams {
  page?: string;
  limit?: string;
  search?: string;
  tags?: string;
  sortBy?: 'title' | 'created_at' | 'updated_at';
  sortOrder?: 'asc' | 'desc';
}

// Error types
export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
}

// Database types (matching Supabase schema)
export interface Database {
  public: {
    Tables: {
      books: {
        Row: Book;
        Insert: Omit<Book, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Book, 'id' | 'user_id' | 'created_at'>>;
      };
      notes: {
        Row: Note;
        Insert: Omit<Note, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Note, 'id' | 'book_id' | 'user_id' | 'created_at'>>;
      };
    };
  };
}
