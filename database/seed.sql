-- Bebleo Database Seed Data
-- This file contains sample data for development and testing
-- Only run this in development environments

-- Note: This seed data assumes you have a test user created
-- Replace 'your-test-user-id' with an actual user ID from auth.users

-- Sample books data
INSERT INTO books (id, user_id, title, author, isbn, description, status, started_at, completed_at) VALUES
(
    uuid_generate_v4(),
    'your-test-user-id', -- Replace with actual user ID
    'The Pragmatic Programmer',
    'David Thomas, Andrew Hunt',
    '9780135957059',
    'Your journey to mastery in software development. A comprehensive guide to becoming a better programmer.',
    'completed',
    '2024-01-01T00:00:00Z',
    '2024-01-15T00:00:00Z'
),
(
    uuid_generate_v4(),
    'your-test-user-id', -- Replace with actual user ID
    'Clean Code',
    'Robert C. Martin',
    '9780132350884',
    'A handbook of agile software craftsmanship. Learn to write code that is clean, readable, and maintainable.',
    'reading',
    '2024-02-01T00:00:00Z',
    NULL
),
(
    uuid_generate_v4(),
    'your-test-user-id', -- Replace with actual user ID
    'Design Patterns',
    'Gang of Four',
    '9780201633610',
    'Elements of reusable object-oriented software. The classic book on design patterns.',
    'to-read',
    NULL,
    NULL
),
(
    uuid_generate_v4(),
    'your-test-user-id', -- Replace with actual user ID
    'Atomic Habits',
    'James Clear',
    '9780735211292',
    'An easy and proven way to build good habits and break bad ones.',
    'completed',
    '2024-01-20T00:00:00Z',
    '2024-02-05T00:00:00Z'
);

-- Sample notes data (these will need to reference actual book IDs)
-- You'll need to update the book_id values after running the books insert

-- Example notes for "The Pragmatic Programmer"
INSERT INTO notes (book_id, user_id, title, content, page_number, chapter, tags) VALUES
(
    (SELECT id FROM books WHERE title = 'The Pragmatic Programmer' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'DRY Principle',
    'Don''t Repeat Yourself - Every piece of knowledge must have a single, unambiguous, authoritative representation within a system.',
    27,
    'Chapter 2',
    ARRAY['principles', 'dry', 'best-practices']
),
(
    (SELECT id FROM books WHERE title = 'The Pragmatic Programmer' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'Orthogonality',
    'Orthogonal systems are easier to design, build, test, and extend. Changes to one component don''t affect others.',
    34,
    'Chapter 2',
    ARRAY['design', 'architecture', 'principles']
);

-- Example notes for "Clean Code"
INSERT INTO notes (book_id, user_id, title, content, page_number, chapter, tags) VALUES
(
    (SELECT id FROM books WHERE title = 'Clean Code' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'Meaningful Names',
    'Use intention-revealing names. The name of a variable, function, or class should answer all the big questions.',
    18,
    'Chapter 2',
    ARRAY['naming', 'readability', 'best-practices']
),
(
    (SELECT id FROM books WHERE title = 'Clean Code' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'Functions Should Be Small',
    'Functions should be small. They should be smaller than that. The first rule of functions is that they should be small.',
    31,
    'Chapter 3',
    ARRAY['functions', 'design', 'best-practices']
);

-- Example notes for "Atomic Habits"
INSERT INTO notes (book_id, user_id, title, content, page_number, chapter, tags) VALUES
(
    (SELECT id FROM books WHERE title = 'Atomic Habits' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'The 1% Rule',
    'If you can get 1% better each day for one year, you''ll end up thirty-seven times better by the time you''re done.',
    15,
    'Chapter 1',
    ARRAY['improvement', 'habits', 'growth']
),
(
    (SELECT id FROM books WHERE title = 'Atomic Habits' LIMIT 1),
    'your-test-user-id', -- Replace with actual user ID
    'Habit Stacking',
    'After [CURRENT HABIT], I will [NEW HABIT]. This is a simple way to build new habits by stacking them on existing ones.',
    74,
    'Chapter 5',
    ARRAY['habit-formation', 'strategy', 'implementation']
);
