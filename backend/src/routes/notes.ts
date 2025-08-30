import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { validate, validateQuery, createNoteSchema, updateNoteSchema, noteQuerySchema } from '../middleware/validation';
import {
  getNotesByBook,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} from '../controllers/noteController';

const router = Router();

/**
 * @route   GET /api/books/:bookId/notes
 * @desc    Get all notes for a specific book
 * @access  Private
 */
router.get(
  '/books/:bookId/notes',
  validateQuery(noteQuerySchema),
  asyncHandler(getNotesByBook)
);

/**
 * @route   GET /api/notes/:id
 * @desc    Get note by ID
 * @access  Private
 */
router.get(
  '/:id',
  asyncHandler(getNoteById)
);

/**
 * @route   POST /api/books/:bookId/notes
 * @desc    Create new note for a book
 * @access  Private
 */
router.post(
  '/books/:bookId/notes',
  validate(createNoteSchema),
  asyncHandler(createNote)
);

/**
 * @route   PUT /api/notes/:id
 * @desc    Update note
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateNoteSchema),
  asyncHandler(updateNote)
);

/**
 * @route   DELETE /api/notes/:id
 * @desc    Delete note
 * @access  Private
 */
router.delete(
  '/:id',
  asyncHandler(deleteNote)
);

export default router;
