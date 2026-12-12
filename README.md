# Backend Projects

**Author:** Nayana Priya  
**Institution:** SRM Institute of Science and Technology, Ramapuram (B.Tech IT)

This repository contains three independent Node.js, Express, and MongoDB backend projects organized inside one repository.

---

## Repository Structure

```text
backend-projects/
├── todo-rest-api/        # Assignment 1: To-Do List REST API (MongoDB + Postman)
├── user-auth-api/        # Assignment 2: User Authentication API (bcryptjs + JWT)
├── notes-app-backend/    # Mini Project: JWT-Secured Notes App CRUD API
└── README.md
```

---

## 1. To-Do List REST API (`todo-rest-api/`)

A RESTful API for managing tasks using **Node.js**, **Express**, and **MongoDB**.

* **Endpoints:**
  * `GET /api/todos` — Get all tasks
  * `POST /api/todos` — Add a new task
  * `PUT /api/todos/:id` — Update a task
  * `DELETE /api/todos/:id` — Delete a task
* **How to run:**
  ```bash
  cd todo-rest-api
  npm install
  # Create a .env file from .env.example
  npm start
  ```

---

## 2. User Authentication API (`user-auth-api/`)

An authentication backend implementing **password encryption** (`bcryptjs`) and **JWT-based authentication** (`jsonwebtoken`).

* **Endpoints:**
  * `POST /api/auth/register` — Register a new user with an encrypted password
  * `POST /api/auth/login` — Log in and receive a JWT token
  * `GET /api/auth/profile` — Protected route requiring `Authorization: Bearer <token>`
* **How to run:**
  ```bash
  cd user-auth-api
  npm install
  # Create a .env file from .env.example
  npm start
  ```

---

## 3. Notes App Backend (`notes-app-backend/`)

A mini-project backend API for a notes-taking application with full **CRUD operations**, where all `/api/notes` routes are secured with **JWT authentication** and scoped to the logged-in user.

* **Endpoints:**
  * `POST /api/auth/register` & `POST /api/auth/login` — User registration and login
  * `GET /api/notes` — Get all notes for the logged-in user (JWT required)
  * `GET /api/notes/:id` — Get a single note by ID (JWT required)
  * `POST /api/notes` — Create a new note (JWT required)
  * `PUT /api/notes/:id` — Update a note (JWT required)
  * `DELETE /api/notes/:id` — Delete a note (JWT required)
* **How to run:**
  ```bash
  cd notes-app-backend
  npm install
  # Create a .env file from .env.example
  npm start
  ```
