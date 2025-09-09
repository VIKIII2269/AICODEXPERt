# AI Code Review Platform

## Quick Start
1. Copy `.env.example` to `.env` and fill in values
2. Start services: `docker-compose up -d`
3. Install deps: `npm install && cd frontend && npm install`
4. Setup DB: `npx prisma migrate dev`
5. Start backend: `npm run dev`
6. Start frontend: `cd frontend && npm run dev`

## Usage
- Visit http://localhost:5173 for frontend
- GraphQL playground at http://localhost:4000/graphql
- Paste diff in New Review, get AI feedback
