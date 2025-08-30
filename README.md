# Bebleo - Book Notes Management App

Bebleo is a modern web application for managing your book reading notes. Keep track of books you're reading and organize your thoughts and insights as you go.

## Features

- 📚 **Book Management**: Add, edit, and organize your book collection
- 📝 **Note Taking**: Create detailed notes for each book with rich text support
- 🔍 **Search & Filter**: Easily find books and notes
- 👤 **User Authentication**: Secure user accounts with Supabase Auth
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🐳 **Containerized**: Ready for deployment with Docker

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript, Tailwind CSS
- **Backend**: Node.js with Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Containerization**: Docker & Docker Compose
- **Testing**: Jest, React Testing Library, Supertest
- **Code Quality**: ESLint, Prettier, Husky

## Project Structure

```
bebleo/
├── frontend/                 # Next.js frontend application
├── backend/                  # Express.js API server
├── database/                 # Database migrations and seeds
├── docker/                   # Docker configuration files
├── docs/                     # Project documentation
├── .github/                  # GitHub workflows and templates
├── docker-compose.yml        # Multi-container orchestration
└── README.md                 # This file
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- Supabase account

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd bebleo
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/api-docs

### Manual Development Setup

1. **Install dependencies**
   ```bash
   # Frontend
   cd frontend && npm install
   
   # Backend
   cd ../backend && npm install
   ```

2. **Start development servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

## Database Schema

### Books Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to auth.users)
- `title` (Text, Required)
- `author` (Text, Required)
- `isbn` (Text, Optional)
- `description` (Text, Optional)
- `cover_image_url` (Text, Optional)
- `status` (Enum: 'to-read', 'reading', 'completed')
- `started_at` (Timestamp, Optional)
- `completed_at` (Timestamp, Optional)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### Notes Table
- `id` (UUID, Primary Key)
- `book_id` (UUID, Foreign Key to books)
- `user_id` (UUID, Foreign Key to auth.users)
- `title` (Text, Required)
- `content` (Text, Required)
- `page_number` (Integer, Optional)
- `chapter` (Text, Optional)
- `tags` (Text Array, Optional)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## API Endpoints

### Books
- `GET /api/books` - List user's books
- `POST /api/books` - Create new book
- `GET /api/books/:id` - Get book details
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Notes
- `GET /api/books/:bookId/notes` - List notes for a book
- `POST /api/books/:bookId/notes` - Create new note
- `GET /api/notes/:id` - Get note details
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
