import { Response } from 'express';
import { supabase } from '../config/supabase';
import { 
  AuthenticatedRequest, 
  ApiResponse, 
  PaginatedResponse, 
  Note, 
  CreateNoteRequest, 
  UpdateNoteRequest,
  NoteQueryParams,
  ApiError
} from '../types';

/**
 * Get all notes for a specific book
 */
export const getNotesByBook = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { bookId } = req.params;
    const userId = req.user!.id;
    const { 
      page = 1, 
      limit = 10, 
      search, 
      tags,
      sortBy = 'created_at', 
      sortOrder = 'desc' 
    } = req.query as NoteQueryParams;

    // First verify the book belongs to the user
    const { data: book, error: bookError } = await supabase
      .from('books')
      .select('id')
      .eq('id', bookId)
      .eq('user_id', userId)
      .single();

    if (bookError || !book) {
      const notFoundError: ApiError = new Error('Book not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const offset = (Number(page) - 1) * Number(limit);

    // Build query
    let query = supabase
      .from('notes')
      .select('*', { count: 'exact' })
      .eq('book_id', bookId)
      .eq('user_id', userId);

    // Apply filters
    if (search) {
      query = query.or(`title.ilike.%${search}%,content.ilike.%${search}%`);
    }

    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      query = query.overlaps('tags', tagArray);
    }

    // Apply sorting and pagination
    query = query
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(offset, offset + Number(limit) - 1);

    const { data: notes, error, count } = await query;

    if (error) {
      throw error;
    }

    const totalPages = Math.ceil((count || 0) / Number(limit));

    const response: PaginatedResponse<Note> = {
      success: true,
      data: notes || [],
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count || 0,
        totalPages
      }
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single note by ID
 */
export const getNoteById = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const { data: note, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !note) {
      const notFoundError: ApiError = new Error('Note not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const response: ApiResponse<Note> = {
      success: true,
      data: note
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new note for a book
 */
export const createNote = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { bookId } = req.params;
    const userId = req.user!.id;
    const noteData: CreateNoteRequest = req.body;

    // First verify the book belongs to the user
    const { data: book, error: bookError } = await supabase
      .from('books')
      .select('id')
      .eq('id', bookId)
      .eq('user_id', userId)
      .single();

    if (bookError || !book) {
      const notFoundError: ApiError = new Error('Book not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const { data: note, error } = await supabase
      .from('notes')
      .insert({
        ...noteData,
        book_id: bookId,
        user_id: userId
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    const response: ApiResponse<Note> = {
      success: true,
      data: note,
      message: 'Note created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    const apiError: ApiError = new Error('Failed to create note');
    apiError.statusCode = 500;
    throw apiError;
  }
};

/**
 * Update a note
 */
export const updateNote = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    const updateData: UpdateNoteRequest = req.body;

    // First check if note exists and belongs to user
    const { data: existingNote, error: fetchError } = await supabase
      .from('notes')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !existingNote) {
      const notFoundError: ApiError = new Error('Note not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const { data: note, error } = await supabase
      .from('notes')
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

    const response: ApiResponse<Note> = {
      success: true,
      data: note,
      message: 'Note updated successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a note
 */
export const deleteNote = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // First check if note exists and belongs to user
    const { data: existingNote, error: fetchError } = await supabase
      .from('notes')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !existingNote) {
      const notFoundError: ApiError = new Error('Note not found');
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      throw error;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Note deleted successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};
