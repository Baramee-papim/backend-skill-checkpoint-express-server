# Express Q&A API Server

A RESTful API server built with Express.js and PostgreSQL for managing questions and answers with voting functionality. This project provides a complete backend solution for a Q&A platform similar to Stack Overflow.

## 📋 Table of Contents

- [Project Description](#project-description)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Error Handling](#error-handling)
- [License](#license)

## Project Description

This Express.js server provides a comprehensive REST API for managing questions and answers. Users can create, read, update, and delete questions, add answers to questions, and vote on both questions and answers. The application uses PostgreSQL as the database and implements proper error handling and validation.

### What This Project Does

- **Question Management**: Full CRUD operations for questions with title, description, and category
- **Answer Management**: Add and retrieve answers for specific questions
- **Voting System**: Upvote (+1) or downvote (-1) questions and answers
- **Search Functionality**: Search questions by title, description, or category

### Why This Project Was Built

This project serves as a backend skill checkpoint demonstrating proficiency in:
- Building RESTful APIs with Express.js
- Database integration with PostgreSQL
- Error handling and input validation
- API endpoint design and implementation
- Modular code organization with Express Router

## Features

- ✅ Create, read, update, and delete questions
- ✅ Add answers to questions
- ✅ Retrieve all answers for a specific question
- ✅ Delete all answers for a question
- ✅ Vote on questions (upvote/downvote)
- ✅ Vote on answers (upvote/downvote)
- ✅ Search questions by title, description, or category
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ PostgreSQL connection pooling
- ✅ Modular route organization using Express Router

## Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database management system
- **pg** - PostgreSQL client for Node.js
- **nodemon** - Development tool for auto-restarting the server

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (Node Package Manager)
- **PostgreSQL** (v12 or higher)
- **Git** (optional, for cloning the repository)

## Installation

1. **Clone the repository** (or download the project files)
   ```bash
   git clone <repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up PostgreSQL database** (see [Database Setup](#database-setup) section)

4. **Configure database connection** (see [Configuration](#configuration) section)

5. **Start the development server**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:4000`

## Database Setup

1. **Create a PostgreSQL database**
   ```sql
   CREATE DATABASE backendskillcheck;
   ```

2. **Create the required tables**

   Run the following SQL commands in your PostgreSQL database:

   ```sql
   -- Questions table
   CREATE TABLE questions (
       id SERIAL PRIMARY KEY,
       title VARCHAR(255) NOT NULL,
       description TEXT,
       category VARCHAR(100),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   -- Answers table
   CREATE TABLE answers (
       id SERIAL PRIMARY KEY,
       question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
       content TEXT NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   -- Question votes table
   CREATE TABLE question_votes (
       id SERIAL PRIMARY KEY,
       question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
       vote INTEGER NOT NULL CHECK (vote IN (1, -1)),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   -- Answer votes table
   CREATE TABLE answer_votes (
       id SERIAL PRIMARY KEY,
       answer_id INTEGER NOT NULL REFERENCES answers(id) ON DELETE CASCADE,
       vote INTEGER NOT NULL CHECK (vote IN (1, -1)),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

## Configuration

Update the database connection string in `utils/db.mjs`:

```javascript
const connectionPool = new Pool({
  connectionString: "postgresql://username:password@localhost:5432/database_name",
});
```

**⚠️ Security Note**: For production environments, use environment variables instead of hardcoding credentials:

```javascript
const connectionPool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
```

Create a `.env` file:
```
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

## Usage

### Testing the Server

Once the server is running, test the API endpoint:

```bash
curl http://localhost:4000/test
```

Expected response:
```json
"Server API is working 🚀"
```

### Example API Calls

**Create a Question:**
```bash
curl -X POST http://localhost:4000/question \
  -H "Content-Type: application/json" \
  -d '{
    "title": "How to use Express.js?",
    "description": "I am new to Express.js and need help getting started.",
    "category": "Programming"
  }'
```

**Get All Questions:**
```bash
curl http://localhost:4000/questions
```

**Search Questions:**
```bash
curl "http://localhost:4000/questions/search?category=Programming"
```

**Add an Answer:**
```bash
curl -X POST http://localhost:4000/questions/1/answers \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Express.js is a minimal web framework for Node.js..."
  }'
```

**Vote on a Question:**
```bash
curl -X POST http://localhost:4000/questions/1/vote \
  -H "Content-Type: application/json" \
  -d '{
    "vote": 1
  }'
```

## API Endpoints

### Questions

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/question` | Create a new question |
| `GET` | `/questions` | Get all questions |
| `GET` | `/questions/:questionId` | Get a specific question by ID |
| `PUT` | `/questions/:questionId` | Update a question |
| `DELETE` | `/questions/:questionId` | Delete a question |
| `GET` | `/questions/search` | Search questions (query params: `title`, `description`, `category`) |
| `POST` | `/questions/:questionId/vote` | Vote on a question (`vote`: 1 or -1) |

### Answers

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/questions/:questionId/answers` | Add an answer to a question |
| `GET` | `/questions/:questionId/answers` | Get all answers for a question |
| `DELETE` | `/questions/:questionId/answers` | Delete all answers for a question |
| `POST` | `/answers/:answerId/vote` | Vote on an answer (`vote`: 1 or -1) |

### Test

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/test` | Test if the server is running |

## Project Structure

```
backend-skill-checkpoint-express-server/
│
├── app.mjs                 # Main Express application file
├── package.json            # Project dependencies and scripts
├── package-lock.json       # Locked dependency versions
├── README.md              # Project documentation
│
├── routes/                 # Route handlers organized by feature
│   ├── questions.mjs      # Question CRUD operations and search
│   ├── answers.mjs        # Answer management for questions
│   ├── votes.mjs          # Voting functionality for questions and answers
│   └── test.mjs           # Test endpoint
│
└── utils/
    └── db.mjs             # PostgreSQL connection pool configuration
```

### Route Organization

The project uses Express Router to organize routes into separate modules:

- **`routes/questions.mjs`**: Handles all question-related endpoints (CRUD, search)
- **`routes/answers.mjs`**: Handles answer endpoints for questions (uses `mergeParams: true` to access `questionId` from parent route)
- **`routes/votes.mjs`**: Handles voting endpoints for both questions and answers
- **`routes/test.mjs`**: Simple test endpoint to verify server is running

## Error Handling

The API implements comprehensive error handling:

- **400 Bad Request**: Invalid request data or parameters
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

## Future Improvements

- [ ] Add user authentication and authorization
- [ ] Implement pagination for questions and answers
- [ ] Add sorting and filtering options
- [ ] Implement rate limiting
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Add unit and integration tests
- [ ] Use environment variables for configuration
- [ ] Add request logging middleware
- [ ] Implement CORS configuration
- [ ] Add database migrations

## License

ISC

---

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## Author

Developed as part of a backend skill checkpoint assignment.

---

**Note**: This project is for educational purposes. Make sure to secure your database credentials and use environment variables in production environments.
