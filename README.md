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

## API Reference

**Base URL:** `http://localhost:3000`

All paths below are relative to the base URL. Send JSON requests with:

```http
Content-Type: application/json
```

For authenticated requests, include:

```http
Authorization: Bearer <JWT_TOKEN>
```

The examples below use fictional data. Replace IDs and tokens with actual values.

> **Verification note:** The route list is based on the project discussion and the existing Postman collection, not a fresh inspection of the source code. Registration and login response structure and the `201` create-post status were previously confirmed. Other example bodies and statuses should be checked against the running API before publishing as exact documentation.

### Endpoint overview

| Method | Endpoint             |      Success | Authentication |
| ------ | -------------------- | -----------: | -------------- |
| POST   | `/api/auth/register` |        201\* | No             |
| POST   | `/api/auth/login`    |        200\* | No             |
| GET    | `/api/users/me`      |          200 | Yes            |
| GET    | `/api/users/:id`     |          200 | Yes            |
| PATCH  | `/api/users/me`      |          200 | Yes            |
| GET    | `/api/posts`         |        200\* | Check route    |
| GET    | `/api/posts/:id`     |        200\* | Check route    |
| POST   | `/api/posts`         |          201 | Yes            |
| PATCH  | `/api/posts/:id`     |        200\* | Yes            |
| DELETE | `/api/posts/:id`     | 200 or 204\* | Yes            |

\* Expected status where not directly verified. For DELETE, document the actual status after checking the response.

## Authentication

### 1. Register a new user

`POST /api/auth/register`

**Request body:**

```json
{
  "email": "jack@example.com",
  "username": "jack00002",
  "password": "ExamplePassword123!",
  "confirmPassword": "ExamplePassword123!",
  "firstName": "Jack",
  "lastName": "Smith"
}
```

**Success — `201 Created` (status to verify)**

```json
{
  "user": {
    "id": 3,
    "email": "jack@example.com",
    "username": "jack00002",
    "firstName": "Jack",
    "lastName": "Smith"
  },
  "token": "Bearer <JWT_TOKEN>"
}
```

The token can be used to authenticate subsequent requests. The password and password hash should not be returned.

**Possible errors:**

| Status | Meaning                                                         |
| ------ | --------------------------------------------------------------- |
| 400    | Invalid input or mismatched passwords                           |
| 409    | Email or username already exists (if implemented as a conflict) |

Example error format (illustrative):

```json
{
  "message": "Passwords do not match."
}
```

### 2. Log in

`POST /api/auth/login`

**Example request body** (verify accepted login fields):

```json
{
  "email": "jack@example.com",
  "password": "ExamplePassword123!"
}
```

**Success — `200 OK` (status to verify)**

```json
{
  "user": {
    "id": 3,
    "email": "jack@example.com",
    "username": "jack00002",
    "firstName": "Jack",
    "lastName": "Smith"
  },
  "token": "Bearer <JWT_TOKEN>"
}
```

The Postman collection strips the `Bearer` prefix before saving the token, because Postman adds the prefix through its Bearer Token authorization setting.

**Possible errors:**

| Status | Meaning              |
| ------ | -------------------- |
| 400    | Invalid request data |
| 401    | Invalid credentials  |

## Users

### 3. Get the current user

`GET /api/users/me`

Requires authentication.

**Success — `200 OK`**

Example profile response (illustrative):

```json
{
  "id": 3,
  "email": "jack@example.com",
  "username": "jack00002",
  "firstName": "Jack",
  "lastName": "Smith"
}
```

**Possible errors:**

| Status | Meaning                                                     |
| ------ | ----------------------------------------------------------- |
| 401    | Missing or invalid JWT                                      |
| 404    | User associated with the token was not found, if applicable |

### 4. Get a user by ID

`GET /api/users/:id`

Requires authentication.

**Example:**

```http
GET /api/users/3
```

**Success — `200 OK`**

Example profile response (illustrative):

```json
{
  "id": 3,
  "email": "jack@example.com",
  "username": "jack00002",
  "firstName": "Jack",
  "lastName": "Smith"
}
```

The returned profile must not contain `passwordHash`.

**Not found — `404 Not Found`**

```json
{
  "message": "User not found."
}
```

**Other possible errors:**

| Status | Meaning                       |
| ------ | ----------------------------- |
| 400    | Invalid user ID, if validated |
| 401    | Missing or invalid JWT        |

### 5. Update the current user

`PATCH /api/users/me`

Requires authentication. The authenticated user is identified through the JWT.

**Example request body** (verify editable fields):

```json
{
  "firstName": "Jack",
  "lastName": "Johnson"
}
```

**Success — `200 OK`**

Example response (illustrative):

```json
{
  "id": 3,
  "email": "jack@example.com",
  "username": "jack00002",
  "firstName": "Jack",
  "lastName": "Johnson"
}
```

**Possible errors:**

| Status | Meaning                                                         |
| ------ | --------------------------------------------------------------- |
| 400    | Invalid update data                                             |
| 401    | Missing or invalid JWT                                          |
| 409    | Updated unique field conflicts with another user, if applicable |

## Posts

The post examples below illustrate a flat JSON response. Confirm the exact fields and whether the API returns a wrapper before treating them as a contract.

### 6. Get posts

`GET /api/posts`

**Success — `200 OK` (verify)**

Example response:

```json
[
  {
    "id": 1,
    "content": "My first post!",
    "user": {
      "id": 3,
      "email": "jack@example.com"
    }
  }
]
```

If the actual endpoint returns pagination metadata or a different structure, replace this example with the real response.

**Possible errors:**

| Status | Meaning                                          |
| ------ | ------------------------------------------------ |
| 401    | Missing or invalid JWT if the route is protected |
| 500    | Unexpected server error                          |

### 7. Get a post by ID

`GET /api/posts/:id`

**Example:**

```http
GET /api/posts/1
```

**Success — `200 OK` (verify)**

Example response:

```json
{
  "id": 1,
  "content": "My first post!",
  "user": {
    "id": 3,
    "email": "jack@example.com"
  }
}
```

The response should explicitly expose only intended post and author fields. In particular, `passwordHash` must never be returned.

**Possible errors:**

| Status | Meaning                                          |
| ------ | ------------------------------------------------ |
| 400    | Invalid post ID, if validated                    |
| 401    | Missing or invalid JWT if the route is protected |
| 404    | Post not found                                   |

### 8. Create a post

`POST /api/posts`

Requires authentication.

**Example request body** (verify the field name):

```json
{
  "content": "My first post!"
}
```

**Success — `201 Created`**

Example response:

```json
{
  "id": 1,
  "content": "My first post!",
  "user": {
    "id": 3,
    "email": "jack@example.com"
  }
}
```

The Postman collection reads the created post's top-level `id` and stores it as `postId`. Subsequent requests reuse that variable.

**Possible errors:**

| Status | Meaning                    |
| ------ | -------------------------- |
| 400    | Invalid or empty post data |
| 401    | Missing or invalid JWT     |

### 9. Update a post

`PATCH /api/posts/:id`

Requires authentication. An ownership check should prevent a user from modifying another user's post.

**Example request body** (verify the field name):

```json
{
  "content": "My updated post!"
}
```

**Success — `200 OK` (verify)**

Example response:

```json
{
  "id": 1,
  "content": "My updated post!",
  "user": {
    "id": 3,
    "email": "jack@example.com"
  }
}
```

**Possible errors:**

| Status | Meaning                                                                 |
| ------ | ----------------------------------------------------------------------- |
| 400    | Invalid update data                                                     |
| 401    | Missing or invalid JWT                                                  |
| 403    | User is not allowed to edit the post, if returned by the implementation |
| 404    | Post not found                                                          |

### 10. Delete a post

`DELETE /api/posts/:id`

Requires authentication. An ownership check should prevent a user from deleting another user's post.

**Possible success responses — verify the actual implementation:**

`204 No Content`:

```http
HTTP/1.1 204 No Content
```

This response has no body.

Alternatively, if the API returns `200 OK`, it may return a confirmation message (illustrative):

```json
{
  "message": "Post deleted successfully."
}
```

**Possible errors:**

| Status | Meaning                                                                   |
| ------ | ------------------------------------------------------------------------- |
| 401    | Missing or invalid JWT                                                    |
| 403    | User is not allowed to delete the post, if returned by the implementation |
| 404    | Post not found                                                            |

## HTTP Status Codes

| Status | Name                  | Meaning                                   |
| -----: | --------------------- | ----------------------------------------- |
|    200 | OK                    | Request completed successfully            |
|    201 | Created               | Resource was created                      |
|    204 | No Content            | Request succeeded without a response body |
|    400 | Bad Request           | Request data is invalid                   |
|    401 | Unauthorized          | Authentication is missing or invalid      |
|    403 | Forbidden             | Authenticated user lacks permission       |
|    404 | Not Found             | Resource does not exist                   |
|    409 | Conflict              | Request conflicts with existing data      |
|    500 | Internal Server Error | Unexpected server-side failure            |

## Deployment

The current demonstration runs locally. A public deployment is not included in this version.
