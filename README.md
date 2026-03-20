# RAG Workspace

A professional TypeScript-based RAG (Retrieval-Augmented Generation) API

## Project Structure

```
src/
├── index.ts                    # Application entry point
├── types/                      # TypeScript type definitions
│   └── index.ts               # All interfaces and types
├── controllers/               # Route handlers with business logic
│   ├── documentController.ts  # Document CRUD operations
│   ├── searchController.ts    # Search and answer endpoints
│   └── conversationController.ts # Conversation management
├── services/                  # Core business logic
│   ├── documentStore.ts       # Document storage and retrieval
│   ├── searchService.ts       # Search implementation
│   ├── conversationStore.ts   # Conversation storage
│   └── answerService.ts       # Answer generation logic
├── routes/                    # Express route definitions
│   ├── documentRoutes.ts      # Document API routes
│   ├── searchRoutes.ts        # Search API routes
│   └── conversationRoutes.ts  # Conversation API routes
└── utils/                     # Helper functions
    ├── tokenizer.ts           # Text tokenization utilities
    ├── scoring.ts             # Search scoring algorithms
    └── validation.ts          # Input validation helpers
```

## Features

- **Type Safety**: Full TypeScript coverage with strict mode enabled
- **Separation of Concerns**: Clean architecture with controllers, services, and routes
- **Document Management**: CRUD operations with version history
- **Search**: Token-based search with relevance scoring
- **Conversations**: Chat-like interface with context retrieval
- **Validation**: Centralized input validation

## API Endpoints

### Health Check

**GET /api/health** - Server health status

```bash
curl http://localhost:3000/api/health
```

Response:

```json
{
  "status": "ok"
}
```

---

### Documents

#### Create a Document

**POST /api/documents** - Create a new document with title, content, and optional tags

```bash
curl -X POST http://localhost:3000/api/documents \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Introduction to TypeScript",
    "content": "TypeScript is a strongly typed programming language that builds on JavaScript. It adds optional static typing to the language.",
    "tags": ["programming", "typescript", "javascript"]
  }'
```

Response:

```json
{
  "id": "1",
  "title": "Introduction to TypeScript",
  "content": "TypeScript is a strongly typed programming language that builds on JavaScript. It adds optional static typing to the language.",
  "tags": ["programming", "typescript", "javascript"],
  "version": 1,
  "createdAt": "2026-03-20T10:30:00.000Z",
  "updatedAt": "2026-03-20T10:30:00.000Z"
}
```

#### Get a Document

**GET /api/documents/:id** - Retrieve a document by ID

```bash
curl http://localhost:3000/api/documents/1
```

Response:

```json
{
  "id": "1",
  "title": "Introduction to TypeScript",
  "content": "TypeScript is a strongly typed programming language that builds on JavaScript. It adds optional static typing to the language.",
  "tags": ["programming", "typescript", "javascript"],
  "version": 1,
  "createdAt": "2026-03-20T10:30:00.000Z",
  "updatedAt": "2026-03-20T10:30:00.000Z"
}
```

#### Get Document History

**GET /api/documents/:id/history** - Get all versions of a document

```bash
curl http://localhost:3000/api/documents/1/history
```

Response:

```json
{
  "versions": [
    {
      "version": 1,
      "title": "Introduction to TypeScript",
      "content": "TypeScript is a strongly typed programming language that builds on JavaScript. It adds optional static typing to the language.",
      "tags": ["programming", "typescript", "javascript"],
      "updatedAt": "2026-03-20T10:30:00.000Z"
    }
  ]
}
```

#### Update a Document

**PUT /api/documents/:id** - Update an existing document

```bash
curl -X PUT http://localhost:3000/api/documents/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Advanced TypeScript",
    "content": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards.",
    "tags": ["programming", "typescript", "advanced"]
  }'
```

Response:

```json
{
  "id": "1",
  "title": "Advanced TypeScript",
  "content": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards.",
  "tags": ["programming", "typescript", "advanced"],
  "version": 2,
  "createdAt": "2026-03-20T10:30:00.000Z",
  "updatedAt": "2026-03-20T10:35:00.000Z"
}
```

---

### Search & Answers

#### Search Documents

**POST /api/search** - Search for relevant documents based on a query

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "typescript programming",
    "topK": 3,
    "tag": "programming"
  }'
```

Response:

```json
{
  "results": [
    {
      "documentId": "1",
      "title": "Advanced TypeScript",
      "version": 2,
      "score": 15,
      "snippet": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards.",
      "createdAt": "2026-03-20T10:30:00.000Z"
    }
  ]
}
```

#### Get Answers with Citations

**POST /api/answers** - Get formatted answers with citations from relevant documents

```bash
curl -X POST http://localhost:3000/api/answers \
  -H "Content-Type: application/json" \
  -d '{
    "query": "what is typescript",
    "topK": 3
  }'
```

Response:

```json
{
  "answer": "Relevant context:\n[1] TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards.",
  "citations": [
    {
      "rank": 1,
      "documentId": "1",
      "score": 15,
      "snippet": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards."
    }
  ]
}
```

---

### Conversations

#### Create a Conversation

**POST /api/conversations** - Create a new conversation session

```bash
curl -X POST http://localhost:3000/api/conversations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TypeScript Learning Session"
  }'
```

Response:

```json
{
  "id": "1",
  "name": "TypeScript Learning Session",
  "messages": []
}
```

#### Get Conversation

**GET /api/conversations/:id** - Retrieve conversation details and history

```bash
curl http://localhost:3000/api/conversations/1
```

Response:

```json
{
  "id": "1",
  "name": "TypeScript Learning Session",
  "messages": [
    {
      "id": "1",
      "role": "user",
      "content": "What is TypeScript?",
      "createdAt": "2026-03-20T10:40:00.000Z"
    },
    {
      "id": "2",
      "role": "assistant",
      "content": "Relevant context:\n[1] TypeScript is a strongly typed programming language.",
      "createdAt": "2026-03-20T10:40:01.000Z",
      "citations": [
        {
          "rank": 1,
          "documentId": "1",
          "score": 15,
          "snippet": "TypeScript is a strongly typed programming language."
        }
      ]
    }
  ]
}
```

#### Add Message to Conversation

**POST /api/conversations/:id/messages** - Add a user message and get AI response with context

```bash
curl -X POST http://localhost:3000/api/conversations/1/messages \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is TypeScript?",
    "topK": 3
  }'
```

Response:

```json
{
  "userMessage": {
    "id": "1",
    "role": "user",
    "content": "What is TypeScript?",
    "createdAt": "2026-03-20T10:40:00.000Z"
  },
  "assistantMessage": {
    "id": "2",
    "role": "assistant",
    "content": "Relevant context:\n[1] TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards.",
    "createdAt": "2026-03-20T10:40:01.000Z",
    "citations": [
      {
        "rank": 1,
        "documentId": "1",
        "score": 15,
        "snippet": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards."
      }
    ]
  },
  "citations": [
    {
      "rank": 1,
      "documentId": "1",
      "score": 15,
      "snippet": "TypeScript is a strongly typed programming language. Learn advanced features like generics, decorators, and type guards."
    }
  ]
}
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

3. Server runs on `http://localhost:3000`

## Code Organization Principles

- **Types**: All interfaces and type definitions centralized for reusability
- **Controllers**: Handle HTTP requests/responses and input validation
- **Services**: Contain business logic and data manipulation
- **Routes**: Define API endpoints and map to controllers
- **Utils**: Reusable helper functions

## Development

This project uses:

- TypeScript 5.7+ with strict mode
- Express.js for API framework
- Node.js ES Modules (ESM)
- tsx for running TypeScript directly
