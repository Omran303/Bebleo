import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ApiError } from '../types';

/**
 * Validation middleware factory
 */
export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const validationError: ApiError = new Error(
        error.details.map(detail => detail.message).join(', ')
      );
      validationError.statusCode = 400;
      validationError.name = 'ValidationError';
      return next(validationError);
    }
    
    next();
  };
};

// Book validation schemas
export const createBookSchema = Joi.object({
  title: Joi.string().required().min(1).max(255).trim(),
  author: Joi.string().required().min(1).max(255).trim(),
  isbn: Joi.string().optional().allow('').pattern(/^(?:\d{10}|\d{13})$/),
  description: Joi.string().optional().allow('').max(2000),
  cover_image_url: Joi.string().optional().allow('').uri(),
  status: Joi.string().valid('to-read', 'reading', 'completed').default('to-read'),
  started_at: Joi.date().iso().optional().allow(null),
  completed_at: Joi.date().iso().optional().allow(null)
});

export const updateBookSchema = Joi.object({
  title: Joi.string().optional().min(1).max(255).trim(),
  author: Joi.string().optional().min(1).max(255).trim(),
  isbn: Joi.string().optional().allow('').pattern(/^(?:\d{10}|\d{13})$/),
  description: Joi.string().optional().allow('').max(2000),
  cover_image_url: Joi.string().optional().allow('').uri(),
  status: Joi.string().valid('to-read', 'reading', 'completed').optional(),
  started_at: Joi.date().iso().optional().allow(null),
  completed_at: Joi.date().iso().optional().allow(null)
});

// Note validation schemas
export const createNoteSchema = Joi.object({
  title: Joi.string().required().min(1).max(255).trim(),
  content: Joi.string().required().min(1).max(10000),
  page_number: Joi.number().integer().min(1).optional().allow(null),
  chapter: Joi.string().optional().allow('').max(255).trim(),
  tags: Joi.array().items(Joi.string().trim().max(50)).max(10).optional()
});

export const updateNoteSchema = Joi.object({
  title: Joi.string().optional().min(1).max(255).trim(),
  content: Joi.string().optional().min(1).max(10000),
  page_number: Joi.number().integer().min(1).optional().allow(null),
  chapter: Joi.string().optional().allow('').max(255).trim(),
  tags: Joi.array().items(Joi.string().trim().max(50)).max(10).optional()
});

// Query parameter validation schemas
export const bookQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('to-read', 'reading', 'completed').optional(),
  search: Joi.string().optional().max(255),
  sortBy: Joi.string().valid('title', 'author', 'created_at', 'updated_at').default('created_at'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc')
});

export const noteQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().optional().max(255),
  tags: Joi.string().optional().max(255),
  sortBy: Joi.string().valid('title', 'created_at', 'updated_at').default('created_at'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc')
});

/**
 * Query parameter validation middleware
 */
export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.query, { abortEarly: false });
    
    if (error) {
      const validationError: ApiError = new Error(
        error.details.map(detail => detail.message).join(', ')
      );
      validationError.statusCode = 400;
      validationError.name = 'ValidationError';
      return next(validationError);
    }
    
    req.query = value;
    next();
  };
};
