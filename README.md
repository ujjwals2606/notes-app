# Notes App

A simple Full Stack Notes Application built using React.js, Node.js, and Express.js.

## Features

* View all notes
* Create a new note
* View note details
* Edit existing notes
* Delete notes
* Loading and error handling

## Project Structure

```
project-root/
│
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── index.js
│   ├── notes.json
│   └── package.json
│
└── README.md
```

## Backend Setup

1. Open terminal

```bash
cd server
```

2. Install dependencies

```bash
npm install
```

3. Start the server

```bash
node index.js
```

Backend runs on:

```
http://localhost:5000
```

## Frontend Setup

1. Open a new terminal

```bash
cd client
```

2. Install dependencies

```bash
npm install
```

3. Start the React application

```bash
npm start
```

Frontend runs on:

```
http://localhost:3000
```

## API Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/notes     | Get all notes     |
| GET    | /api/notes/:id | Get note by ID    |
| POST   | /api/notes     | Create a new note |
| PUT    | /api/notes/:id | Update a note     |
| DELETE | /api/notes/:id | Delete a note     |

## Assumptions

* Notes are stored in a local JSON file.
* No external database is used.
* Backend runs on port 5000.
* Frontend runs on port 3000.
* CORS is enabled for frontend-backend communication.

## Technologies Used

### Frontend

* React.js
* Axios
* React Hooks (useState, useEffect)

### Backend

* Node.js
* Express.js
* CORS

## Author

Ujjwal Singh
