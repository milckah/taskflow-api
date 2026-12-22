# TaskFlow API
A minimal raw Node.js HTTP server.

## Environment
- Node.js: 26.15.0
- npm: YOUR-NPM-VERSION

## Setup
1. Clone the repository
2. Run `npm install`

## Scripts
- `npm start`: runs the server
- `npm run dev`: runs the server and restarts on save
- `node week1/labs/fetch-todos.js`: fetches sample todos

The server runs at http://localhost:3000

## Routes
- `GET /`: welcome message and status
- `GET /health`: health check
- Anything else: JSON 404