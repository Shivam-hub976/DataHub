# The Data Hub

A robust RESTful API backend server built with Node.js and Express.

**Live API URL:** [https://datahub-i0zp.onrender.com/](https://datahub-i0zp.onrender.com/)

---

## Features

- **RESTful Routing:** Full CRUD operations scaffolding for a mock `/posts` resource.
- **In-Memory Database:** State management utilizing array variables to persist data dynamically during server runtime.
- **Custom Middleware:** Global request interception logging HTTP methods, URL paths, and exact timestamps to the server console.
- **Auth Mocking:** A secure `/login` endpoint that validates credentials and generates a mock JSON Web Token (JWT).
- **Defensive Programming:** Safe request body parsing that handles empty payloads gracefully without triggering `500 Internal Server Error` crashes.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Dev Tools:** Nodemon, Thunder Client / Postman

---

### API Endpoints

#### System Route

| Method | Endpoint | Description                  | Body Payload |
| ------ | -------- | ---------------------------- | ------------ |
| `GET`  | `/`      | API welcome and health check | None         |

#### Blog Posts Resource

| Method   | Endpoint     | Description                    | Body Payload                        |
| -------- | ------------ | ------------------------------ | ----------------------------------- |
| `GET`    | `/posts`     | Fetch all blog posts           | None                                |
| `GET`    | `/posts/:id` | Fetch a single blog post by ID | None                                |
| `POST`   | `/posts`     | Create a new blog post         | JSON (`title`, `content`, `author`) |
| `PUT`    | `/posts/:id` | Update an existing blog post   | JSON (`title`, `content`, `author`) |
| `DELETE` | `/posts/:id` | Delete a blog post by ID       | None                                |

#### Authentication Resource

| Method | Endpoint | Description                      | Body Payload                  |
| ------ | -------- | -------------------------------- | ----------------------------- |
| `POST` | `/login` | Mock login to receive a mock JWT | JSON (`username`, `password`) |

---

**Author:** Shivam Kumar  
**Organization:** Prodesk IT
