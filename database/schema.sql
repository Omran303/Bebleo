-- Bebleo Database Schema
-- This file contains the SQL schema for the Bebleo application
-- Run this in your Supabase SQL editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE book_status AS ENUM ('to-read', 'reading', 'completed');

-- Books table
CREATE TABLE IF NOT EXISTS books (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(13),
    description TEXT,
    cover_image_url TEXT,
    status book_status DEFAULT 'to-read',
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT books_title_not_empty CHECK (LENGTH(TRIM(title)) > 0),
    CONSTRAINT books_author_not_empty CHECK (LENGTH(TRIM(author)) > 0),
    CONSTRAINT books_isbn_format CHECK (isbn IS NULL OR isbn ~ '^[0-9]{10}$|^[0-9]{13}$'),
    CONSTRAINT books_dates_logical CHECK (
        (started_at IS NULL OR completed_at IS NULL OR started_at <= completed_at)
    ),
    CONSTRAINT books_status_dates CHECK (
        (status != 'reading' OR started_at IS NOT NULL) AND
        (status != 'completed' OR (started_at IS NOT NULL AND completed_at IS NOT NULL))
    )
);

-- Notes table
CREATE TABLE IF NOT EXISTS notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    page_number INTEGER,
    chapter VARCHAR(255),
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT notes_title_not_empty CHECK (LENGTH(TRIM(title)) > 0),
    CONSTRAINT notes_content_not_empty CHECK (LENGTH(TRIM(content)) > 0),
    CONSTRAINT notes_page_number_positive CHECK (page_number IS NULL OR page_number > 0),
    CONSTRAINT notes_user_book_match CHECK (
        user_id = (SELECT user_id FROM books WHERE id = book_id)
    )
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_books_user_id ON books(user_id);
CREATE INDEX IF NOT EXISTS idx_books_status ON books(status);
CREATE INDEX IF NOT EXISTS idx_books_created_at ON books(created_at);
CREATE INDEX IF NOT EXISTS idx_books_title_author ON books(title, author);

CREATE INDEX IF NOT EXISTS idx_notes_book_id ON notes(book_id);
CREATE INDEX IF NOT EXISTS idx_notes_user_id ON notes(user_id);
CREATE INDEX IF NOT EXISTS idx_notes_created_at ON notes(created_at);
CREATE INDEX IF NOT EXISTS idx_notes_tags ON notes USING GIN(tags);

-- Full-text search indexes
CREATE INDEX IF NOT EXISTS idx_books_search ON books USING GIN(
    to_tsvector('english', title || ' ' || author || ' ' || COALESCE(description, ''))
);

CREATE INDEX IF NOT EXISTS idx_notes_search ON notes USING GIN(
    to_tsvector('english', title || ' ' || content)
);

-- Row Level Security (RLS) policies
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Books policies
CREATE POLICY "Users can view their own books" ON books
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own books" ON books
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own books" ON books
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own books" ON books
    FOR DELETE USING (auth.uid() = user_id);

-- Notes policies
CREATE POLICY "Users can view their own notes" ON notes
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own notes" ON notes
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own notes" ON notes
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notes" ON notes
    FOR DELETE USING (auth.uid() = user_id);

-- Functions for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_books_updated_at 
    BEFORE UPDATE ON books 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notes_updated_at 
    BEFORE UPDATE ON notes 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Function to get book statistics
CREATE OR REPLACE FUNCTION get_user_book_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_books', COUNT(*),
        'to_read', COUNT(*) FILTER (WHERE status = 'to-read'),
        'reading', COUNT(*) FILTER (WHERE status = 'reading'),
        'completed', COUNT(*) FILTER (WHERE status = 'completed'),
        'total_notes', (
            SELECT COUNT(*) 
            FROM notes 
            WHERE user_id = user_uuid
        )
    )
    INTO result
    FROM books
    WHERE user_id = user_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
