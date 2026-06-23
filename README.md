# Student Management REST API

REST API built with Node.js and Express.js. Data stored in memory (array).

## Endpoints

| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| GET    | `/students`        | Get all students   |
| GET    | `/students/:id`    | Get student by ID  |
| POST   | `/students`        | Add a new student  |
| PUT    | `/students/:id`    | Update a student   |
| DELETE | `/students/:id`    | Delete a student   |

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`.

## Testing with Postman / Thunder Client

### POST /students — Add a student

**Body** (JSON):
```json
{
  "name": "John"
}
```

**Response** (201):
```json
{
  "id": 1,
  "name": "John"
}
```

### GET /students — Get all students

**Response** (200):
```json
[
  { "id": 1, "name": "John" }
]
```

### GET /students/1 — Get student by ID

**Response** (200):
```json
{
  "id": 1,
  "name": "John"
}
```

### PUT /students/1 — Update a student

**Body** (JSON):
```json
{
  "name": "John Updated"
}
```

**Response** (200):
```json
{
  "id": 1,
  "name": "John Updated"
}
```

### DELETE /students/1 — Delete a student

**Response** (200):
```json
{
  "message": "Student deleted"
}
```

### Error responses

- `400` — Name is required
- `404` — Student not found

## Screenshots

> Add Postman or Thunder Client screenshots here.
