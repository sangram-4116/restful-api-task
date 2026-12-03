# RESTful API Design & Integration

A full-stack Node.js and Express application demonstrating RESTful CRUD operations integrated with a vanilla JavaScript frontend.

## Setup & Installation
1. Clone the repository
2. Run `npm install`
3. Start the server: `node server.js`
4. Open `http://localhost:3000` in your browser

## API Endpoints

### 1. Get All Resources
* **URL:** `/api/resources`
* **Method:** `GET`
* **Success Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Learn REST APIs",
    "description": "Understand HTTP methods and status codes",
    "status": "Completed"
  }
]
```

### 2. Get Single Resource
* **URL:** `/api/resources/:id`
* **Method:** `GET`
* **Success Response:** `200 OK`
* **Error Response:** `404 Not Found` (`{ "error": "Resource not found" }`)

### 3. Create Resource
* **URL:** `/api/resources`
* **Method:** `POST`
* **Request Payload:**
```json
{
  "title": "New Task",
  "description": "Task details",
  "status": "Pending"
}
```
* **Success Response:** `201 Created`
* **Error Response:** `400 Bad Request` (`{ "error": "Title and description are required" }`)

### 4. Update Resource
* **URL:** `/api/resources/:id`
* **Method:** `PUT`
* **Request Payload:**
```json
{
  "status": "Completed"
}
```
* **Success Response:** `200 OK`
* **Error Response:** `404 Not Found`

### 5. Delete Resource
* **URL:** `/api/resources/:id`
* **Method:** `DELETE`
* **Success Response:** `200 OK` (`{ "message": "Resource deleted successfully" }`)
* **Error Response:** `404 Not Found`
