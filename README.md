# todo-backend

Simple Node.js backend starter project.

## Requirements

- Node.js 24+
- npm 11+

## Install

```bash
npm install
```

## Run

Start server:

```bash
npm start
```

Run in watch mode (auto restart on file changes):

```bash
npm run dev
```

Default server URL: `http://localhost:3000`

## Project Structure

```text
todo-backend/
  src/
    index.js
  package.json
  .gitignore
  README.md
```

## API Check

When the server is running, open `http://localhost:3000`.

Expected JSON response:

```json
{
  "message": "Node.js backend is running",
  "method": "GET",
  "path": "/"
}
```
