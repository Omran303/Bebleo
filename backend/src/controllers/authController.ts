import { Request, Response } from 'express';
import { supabaseClient } from '../config/supabase';
import { AuthenticatedRequest, ApiResponse, User, ApiError } from '../types';

/**
 * Register a new user
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const validationError: ApiError = new Error('Email and password are required');
      validationError.statusCode = 400;
      throw validationError;
    }

    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
    });

    if (error) {
      const authError: ApiError = new Error(error.message);
      authError.statusCode = 400;
      throw authError;
    }

    const response: ApiResponse = {
      success: true,
      message: 'User registered successfully. Please check your email for verification.',
      data: {
        user: data.user,
        session: data.session
      }
    };

    res.status(201).json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Login user
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const validationError: ApiError = new Error('Email and password are required');
      validationError.statusCode = 400;
      throw validationError;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      const authError: ApiError = new Error('Invalid credentials');
      authError.statusCode = 401;
      throw authError;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Login successful',
      data: {
        user: data.user,
        session: data.session
      }
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Logout user
 */
export const logout = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      
      // Sign out the user
      await supabaseClient.auth.signOut();
    }

    const response: ApiResponse = {
      success: true,
      message: 'Logout successful'
    };

    res.json(response);
  } catch (error) {
    // Even if logout fails, we should return success
    const response: ApiResponse = {
      success: true,
      message: 'Logout successful'
    };

    res.json(response);
  }
};

/**
 * Get current user profile
 */
export const getProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;

    if (!user) {
      const authError: ApiError = new Error('User not authenticated');
      authError.statusCode = 401;
      throw authError;
    }

    const response: ApiResponse<User> = {
      success: true,
      data: user
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Refresh access token
 */
export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      const validationError: ApiError = new Error('Refresh token is required');
      validationError.statusCode = 400;
      throw validationError;
    }

    const { data, error } = await supabaseClient.auth.refreshSession({
      refresh_token
    });

    if (error) {
      const authError: ApiError = new Error('Invalid refresh token');
      authError.statusCode = 401;
      throw authError;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Token refreshed successfully',
      data: {
        session: data.session
      }
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Request password reset
 */
export const requestPasswordReset = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    if (!email) {
      const validationError: ApiError = new Error('Email is required');
      validationError.statusCode = 400;
      throw validationError;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.CORS_ORIGIN}/reset-password`
    });

    if (error) {
      const authError: ApiError = new Error(error.message);
      authError.statusCode = 400;
      throw authError;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Password reset email sent successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Update password
 */
export const updatePassword = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { password } = req.body;

    if (!password) {
      const validationError: ApiError = new Error('New password is required');
      validationError.statusCode = 400;
      throw validationError;
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const authError: ApiError = new Error('Authorization token required');
      authError.statusCode = 401;
      throw authError;
    }

    const token = authHeader.substring(7);

    const { error } = await supabaseClient.auth.updateUser({
      password
    });

    if (error) {
      const authError: ApiError = new Error(error.message);
      authError.statusCode = 400;
      throw authError;
    }

    const response: ApiResponse = {
      success: true,
      message: 'Password updated successfully'
    };

    res.json(response);
  } catch (error) {
    throw error;
  }
};
