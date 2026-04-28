# Assignment 3B

Student Name: Atharv Sonmale

Problem Statement: Create four APIs using Node.js, ExpressJS and MongoDB for CRUD operations.

## How to run

```bash
npm install
npm start
```

MongoDB URL used:

```text
mongodb://127.0.0.1:27017/task_manager
```

Note: If MongoDB is not running, the API still works using temporary in-memory data for practice.

## API Endpoints

Create:

```http
POST http://localhost:4000/api/tasks
```

Body:

```json
{
  "title": "Complete WAD assignment",
  "description": "Finish CRUD API",
  "status": "Pending",
  "dueDate": "2026-05-05"
}
```

Read:

```http
GET http://localhost:4000/api/tasks
```

Update:

```http
PUT http://localhost:4000/api/tasks/task_id_here
```

Delete:

```http
DELETE http://localhost:4000/api/tasks/task_id_here
```

Conclusion: CRUD APIs are created using Node.js, ExpressJS and MongoDB.
