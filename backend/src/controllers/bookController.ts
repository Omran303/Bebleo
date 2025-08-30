import { Response } from 'express';
import { supabase } from '../config/supabase';
import { 
  AuthenticatedRequest, 
  ApiResponse, 
  PaginatedResponse, 
  Book, 
  CreateBookRequest, 
  UpdateBookRequest,
  BookQueryParams,
  ApiError
} from '../types';

/**
 * Get all books for the authenticated user
 */
export const getBooks = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { 
      page = 1, 
      limit = 10, 
      status, 
      search, 
      sortBy = 'created_at', 
      sortOrder = 'desc' 
    } = req.query as BookQueryParams;

    const offset = (Number(page) - 1) * Number(limit);

    // Build query
    let query = supabase
      .from('books')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }

    if (search) {
      query = query.or(`title.ilike.%${search}%,author.ilike.%${search}%`);
    }

    // Apply sorting and pagination
    query = query
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(offset, offset + Number(limit) - 1);

    const { data: books, error, count } = await query;

    if (error) {
      throw error;
    }

    const totalPages = Math.ceil((count || 0) / Number(limit));

    const response: PaginatedResponse<Book> = {
      success: true,
      data: books || [],
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count || 0,
        totalPages
      }
    };

    res.json(response);
  } catch (error) {
    const apiError: ApiError = new Error('Failed to fetch books');
    apiError.statusCode = 500;
    throw apiError;
  }
};

/**
 * Get a single book by ID
 */
export const getBookById = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const { data: book, error } = await supabase
      .from('books')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !book) {
      const notFoundError: ApiError = new Error('Book not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const response: ApiResponse<Book> = {
      success: true,
      data: book
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new book
 */
export const createBook = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const bookData: CreateBookRequest = req.body;

    const { data: book, error } = await supabase
      .from('books')
      .insert({
        ...bookData,
        user_id: userId
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    const response: ApiResponse<Book> = {
      success: true,
      data: book,
      message: 'Book created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    const apiError: ApiError = new Error('Failed to create book');
    apiError.statusCode = 500;
    throw apiError;
  }
};

/**
 * Update a book
 */
export const updateBook = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    const updateData: UpdateBookRequest = req.body;

    // First check if book exists and belongs to user
    const { data: existingBook, error: fetchError } = await supabase
      .from('books')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !existingBook) {
      const notFoundError: ApiError = new Error('Book not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const { data: book, error } = await supabase
      .from('books')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw error;
    }

    const response: ApiResponse<Book> = {
      success: true,
      data: book,
      message: 'Book updated successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a book
 */
export const deleteBook = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // First check if book exists and belongs to user
    const { data: existingBook, error: fetchError } = await supabase
      .from('books')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !existingBook) {
      const notFoundError: ApiError = new Error('Book not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    // Delete associated notes first (cascade delete)
    await supabase
      .from('notes')
      .delete()
      .eq('book_id', id)
      .eq('user_id', userId);

    // Delete the book
    const { error } = await supabase
      .from('books')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      throw error;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Book deleted successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};
