# TaskFlow API

A RESTful Task Management API built using Node.js and Express.

## Features

- Create Task
- View All Tasks
- View Task by ID
- Update Task
- Delete Task
- UUID for Task IDs
- JSON File Storage
- Error Handling
- CORS Enabled
- Morgan Logger

## Technologies Used

- Node.js
- Express.js
- UUID
- Morgan
- CORS

## Installation

```bash
npm install
```

Run the server:

```bash
npm run dev
```

Server:

```
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |