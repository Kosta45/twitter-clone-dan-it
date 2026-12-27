# Twitter Clone --- Backend API

Final individual project for the Node.js course at DAN.IT.

A REST API for user authentication, profile management, and posts, built
with Node.js, TypeScript, Express, PostgreSQL, and TypeORM.

## Tech Stack

- Node.js
- TypeScript
- Express
- PostgreSQL
- TypeORM
- JWT
- Postman

## Features

- User registration and login
- JWT-based authentication
- Retrieve the current user's profile and other users' profiles by ID
- Update the current user's profile
- Create, retrieve, update, and delete posts
- Explicitly select response fields to prevent sensitive data, such as
  `passwordHash`, from being exposed

## Architecture

The application follows a layered architecture:

`Route → Controller → Service → Repository → PostgreSQL`

- **Routes** define HTTP endpoints.
- **Controllers** handle HTTP requests and responses.
- **Services** contain business logic.
- **Repositories** access data using TypeORM.
- **PostgreSQL** stores application data.

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL

### Installation

1.  Clone the repository and install dependencies:

```bash
npm install
```

2.  Create and configure a `.env` file according to the project's
    database and JWT configuration. Do not commit real credentials or
    secrets.

3.  Make sure the database schema is initialized before starting the
    server.

4.  Start the development server:

```bash
npm run dev
```

The local API address used for the demonstration is
`http://localhost:3000`.

## Main API Endpoints

Method Endpoint Description

---

POST `/api/auth/register` Register a user
POST `/api/auth/login` Log in
GET `/api/users/me` Get the current user's profile
GET `/api/users/:id` Get a user by ID
PATCH `/api/users/me` Update the current user's profile
GET `/api/posts` Get posts
GET `/api/posts/:id` Get a post by ID
POST `/api/posts` Create a post
PATCH `/api/posts/:id` Update a post
DELETE `/api/posts/:id` Delete a post

## Deployment

The current demonstration runs locally. A public deployment is not
included in this version.
