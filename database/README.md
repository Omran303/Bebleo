# Database Setup Guide

This guide will help you set up the Supabase database for the Bebleo application.

## Prerequisites

- A Supabase account (sign up at [supabase.com](https://supabase.com))
- Access to the Supabase dashboard

## Setup Steps

### 1. Create a New Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `bebleo`
   - **Database Password**: Choose a strong password
   - **Region**: Select the region closest to your users
5. Click "Create new project"

### 2. Configure Authentication

1. In your Supabase dashboard, go to **Authentication** > **Settings**
2. Configure the following settings:
   - **Site URL**: `http://localhost:3000` (for development)
   - **Redirect URLs**: Add `http://localhost:3000/auth/callback`
3. Enable email authentication (should be enabled by default)
4. Optionally, configure email templates under **Auth** > **Templates**

### 3. Set Up the Database Schema

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `schema.sql` from this directory
3. Paste it into the SQL editor and click "Run"
4. This will create:
   - The `books` and `notes` tables
   - Necessary indexes for performance
   - Row Level Security (RLS) policies
   - Helper functions

### 4. Add Sample Data (Optional)

1. In the **SQL Editor**, create a new query
2. Copy the contents of `seed.sql` from this directory
3. **Important**: Replace `'your-test-user-id'` with an actual user ID:
   - First, create a test user through your application's registration
   - Go to **Authentication** > **Users** to find the user ID
   - Replace all instances of `'your-test-user-id'` in the seed file
4. Run the query to insert sample data

### 5. Get Your API Keys

1. Go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (e.g., `https://your-project.supabase.co`)
   - **anon public** key
   - **service_role** key (keep this secret!)

### 6. Configure Environment Variables

1. In your project root, copy `.env.example` to `.env.local`
2. Fill in the Supabase values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

### 7. Test the Connection

1. Start your development server
2. Try registering a new user
3. Check the **Authentication** > **Users** tab in Supabase to confirm the user was created
4. Try creating a book and note to test the database operations

## Database Schema Overview

### Tables

#### `books`
- Stores book information for each user
- Includes metadata like title, author, ISBN, status
- Tracks reading progress with start/completion dates

#### `notes`
- Stores notes associated with books
- Supports rich content, page numbers, chapters, and tags
- Linked to books via foreign key relationship

### Security

- **Row Level Security (RLS)** is enabled on all tables
- Users can only access their own data
- Policies are automatically enforced at the database level

### Performance

- Indexes are created for common query patterns
- Full-text search is supported for books and notes
- GIN indexes are used for array fields (tags)

## Troubleshooting

### Common Issues

1. **RLS Policy Errors**
   - Make sure you're authenticated when making requests
   - Check that the user ID matches the authenticated user

2. **Connection Errors**
   - Verify your environment variables are correct
   - Check that your Supabase project is active

3. **Migration Issues**
   - If you need to reset the database, you can drop tables and re-run the schema
   - Be careful in production environments

### Useful SQL Queries

```sql
-- Check user statistics
SELECT * FROM get_user_book_stats('user-id-here');

-- Find books with notes
SELECT b.title, COUNT(n.id) as note_count
FROM books b
LEFT JOIN notes n ON b.id = n.book_id
WHERE b.user_id = 'user-id-here'
GROUP BY b.id, b.title;

-- Search books and notes
SELECT title, 'book' as type FROM books 
WHERE to_tsvector('english', title || ' ' || author) @@ plainto_tsquery('search term')
UNION
SELECT title, 'note' as type FROM notes 
WHERE to_tsvector('english', title || ' ' || content) @@ plainto_tsquery('search term');
```

## Production Considerations

1. **Backup Strategy**: Set up automated backups in Supabase
2. **Monitoring**: Enable logging and monitoring
3. **Scaling**: Consider read replicas for high-traffic applications
4. **Security**: Regularly review and update RLS policies
