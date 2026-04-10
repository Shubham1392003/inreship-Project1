# Node.js To-Do List Application API

A comprehensive RESTful To-Do List Application API built with Node.js, Express, and MongoDB. This application allows users to create, view, update, delete, complete, and categorize tasks, and includes additional bonus features like due dates and test suites.

## Features & Requirements Match

- **Task Management**
  - Users can create tasks with a title, description, category, and due date.
  - Users can view a list of all tasks.
  - Users can mark tasks as completed (`PATCH /api/tasks/:id/complete`).
  - Users can edit task details (Title, Description, Due Date, Category).
  - Users can delete tasks.
- **Persistence**
  - MongoDB via Mongoose ORM.
- **Validation**
  - Creating/updating requires a non-empty `title` (using Joi).
  - Marking as complete returns an error if already completed.
  - Robust error handling middleware translates errors to standardized JSON formats.
- **Bonus Features**
  - Included `dueDate` in the data model.
  - Added ability to categorize tasks with `category` field.
  - Implemented unit tests using **Jest** and **Supertest** covering major features.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) installed.
- [MongoDB](https://www.mongodb.com/) running locally or have a MongoDB Atlas URI ready.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd internship-todo-nodejs
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy `.env.example` to `.env` and adjust the configuration.
   ```bash
   cp .env.example .env
   ```
   *`.env` contents:*
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/todo-internship
   ```

### Running the App

- **Development:** `npm run dev` (Runs with Nodemon)
- **Production:** `npm start` (Runs with Node)

The server will be running on `http://localhost:3000`.

### Running Tests

Unit tests handle in-memory operations and standard validations. Make sure MongoDB is running to execute integrations on tests natively (a `todo-test-db` separate database will be used automatically, wiped clean after tests).

```bash
npm test
```

## API Endpoints

### 1. Create a Task
- **POST** `/api/tasks`
- **Body:**
  ```json
  {
    "title": "Finish Interview Practical",
    "description": "Develop Node.js server with MongoDB",
    "category": "Interviews",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }
  ```

### 2. Get All Tasks
- **GET** `/api/tasks`
- Retrieves an array of all tasks along with creation dates.

### 3. Update Task Details
- **PUT** `/api/tasks/:id`
- **Body:**
  ```json
  {
    "title": "Updated title",
    "description": "Updated description"
  }
  ```

### 4. Mark Task as Complete
- **PATCH** `/api/tasks/:id/complete`
- Toggles the completed flag strictly from "false" to "true". Marks an error if already completed.

### 5. Delete a Task
- **DELETE** `/api/tasks/:id`

## Architectural Decisions

1. **Separation of Concerns:** Controllers, Models, Routes, and Middleware are correctly isolated into modular files within `src/` to guarantee future extensibility and maintainability.
2. **Joi Schema Validation:** Robustly ensures requests carry the necessary structure before reaching the Controller, returning immediate sensible errors.
3. **Graceful Error Handling:** Centralized with `src/middlewares/errorHandler.js` meaning the app responds consistently regardless of missing IDs and type casting issues natively thrown by Mongoose.
