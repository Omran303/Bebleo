# Contributing to Bebleo

Thank you for your interest in contributing to Bebleo! This document provides guidelines and information for contributors.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please treat all contributors with respect and create a welcoming environment for everyone.

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- Git
- A Supabase account for testing

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/bebleo.git
   cd bebleo
   ```

2. **Install Dependencies**
   ```bash
   npm run setup
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

4. **Start Development**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Test additions/updates

### Commit Messages

Follow conventional commit format:
- `feat: add new book search functionality`
- `fix: resolve authentication redirect issue`
- `docs: update API documentation`
- `test: add unit tests for book controller`

### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Write clean, documented code
   - Add tests for new functionality
   - Update documentation as needed

3. **Test Your Changes**
   ```bash
   npm run test
   npm run lint
   npm run type-check
   ```

4. **Submit Pull Request**
   - Provide clear description of changes
   - Reference any related issues
   - Ensure CI passes

## Code Standards

### TypeScript

- Use strict TypeScript configuration
- Provide proper type definitions
- Avoid `any` types when possible
- Use meaningful variable and function names

### React/Next.js

- Use functional components with hooks
- Implement proper error boundaries
- Follow React best practices
- Use TypeScript for props and state

### Backend

- Follow RESTful API conventions
- Implement proper error handling
- Use middleware for common functionality
- Write comprehensive validation

### Testing

- Write unit tests for new features
- Maintain test coverage above 80%
- Use meaningful test descriptions
- Mock external dependencies

### Documentation

- Update README for significant changes
- Document new API endpoints
- Add inline comments for complex logic
- Update type definitions

## Project Structure

```
bebleo/
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   └── __tests__/           # Backend tests
├── frontend/                # Next.js application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilities and config
│   │   └── types/           # TypeScript types
│   └── __tests__/           # Frontend tests
├── database/                # Database schema and seeds
├── docs/                    # Documentation
└── .github/                 # GitHub workflows
```

## API Guidelines

### Endpoints

- Use RESTful conventions
- Implement proper HTTP status codes
- Provide consistent error responses
- Include pagination for list endpoints

### Authentication

- All protected routes require authentication
- Use Supabase JWT tokens
- Implement proper authorization checks
- Handle token expiration gracefully

### Validation

- Validate all input data
- Use Joi for schema validation
- Provide meaningful error messages
- Sanitize user input

## Database Guidelines

### Schema Changes

- Create migration scripts
- Update TypeScript types
- Test with sample data
- Document breaking changes

### Queries

- Use parameterized queries
- Implement proper indexing
- Consider performance implications
- Follow RLS policies

## Testing Guidelines

### Backend Tests

- Test all API endpoints
- Mock external dependencies
- Test error conditions
- Verify authentication/authorization

### Frontend Tests

- Test component rendering
- Test user interactions
- Mock API calls
- Test error states

### Integration Tests

- Test complete user flows
- Verify database operations
- Test authentication flows
- Check error handling

## Performance Guidelines

### Frontend

- Optimize bundle size
- Implement code splitting
- Use proper caching strategies
- Optimize images and assets

### Backend

- Implement request caching
- Optimize database queries
- Use compression middleware
- Monitor response times

### Database

- Create appropriate indexes
- Optimize query performance
- Monitor slow queries
- Consider connection pooling

## Security Guidelines

- Never commit secrets or API keys
- Validate and sanitize all inputs
- Implement proper CORS policies
- Use HTTPS in production
- Follow OWASP guidelines
- Implement rate limiting

## Reporting Issues

### Bug Reports

Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots if applicable

### Feature Requests

Include:
- Clear description of the feature
- Use case and benefits
- Proposed implementation approach
- Any relevant mockups or examples

## Getting Help

- Check existing issues and documentation
- Ask questions in GitHub Discussions
- Join our community Discord (if available)
- Contact maintainers for urgent issues

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- GitHub contributor graphs

Thank you for contributing to Bebleo!
