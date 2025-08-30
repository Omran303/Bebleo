import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { validate, validateQuery, createBookSchema, updateBookSchema, bookQuerySchema } from '../middleware/validation';
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from '../controllers/bookController';

const router = Router();

/**
 * @route   GET /api/books
 * @desc    Get all books for authenticated user
 * @access  Private
 */
router.get(
  '/',
  validateQuery(bookQuerySchema),
  asyncHandler(getBooks)
);

/**
 * @route   GET /api/books/:id
 * @desc    Get book by ID
 * @access  Private
 */
router.get(
  '/:id',
  asyncHandler(getBookById)
);

/**
 * @route   POST /api/books
 * @desc    Create new book
 * @access  Private
 */
router.post(
  '/',
  validate(createBookSchema),
  asyncHandler(createBook)
);

/**
 * @route   PUT /api/books/:id
 * @desc    Update book
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateBookSchema),
  asyncHandler(updateBook)
);

/**
 * @route   DELETE /api/books/:id
 * @desc    Delete book
 * @access  Private
 */
router.delete(
  '/:id',
  asyncHandler(deleteBook)
);

export default router;
