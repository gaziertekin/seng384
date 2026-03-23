# Person Management System

This project is a full-stack homework solution built with **React**, **Node.js (Express)**, **PostgreSQL**, and **Docker Compose**.

## Features

- Add a new person with full name and email
- List all people on a separate page
- Update existing records with a modal form
- Delete records with a confirmation dialog
- Client-side and server-side validation
- PostgreSQL persistence with unique email constraint
- One-command Docker startup

## Project Structure

```text
person-management-system/
├── docker-compose.yml
├── .env.example
├── README.md
├── screenshots/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/db.js
│       ├── controllers/personController.js
│       ├── middlewares/errorHandler.js
│       ├── middlewares/notFound.js
│       ├── routes/personRoutes.js
│       ├── services/personService.js
│       └── utils/validators.js
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── api/personApi.js
│       ├── components/
│       ├── pages/
│       ├── styles/app.css
│       └── utils/validation.js
└── db/
    └── init.sql
```

## Required Environment Variables

Create a `.env` file from `.env.example`.

```env
DB_HOST=db
DB_PORT=5432
DB_USER=people_user
DB_PASSWORD=people_password
DB_NAME=people_db
PORT=5000
NODE_ENV=development
```

## Run with Docker

```bash
docker compose up --build
```

## Service URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5001`
- Health check: `http://localhost:5001/health`
- API base path: `http://localhost:5001/api/people`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/people` | Get all people |
| GET | `/api/people/:id` | Get one person |
| POST | `/api/people` | Create a person |
| PUT | `/api/people/:id` | Update a person |
| DELETE | `/api/people/:id` | Delete a person |

## Validation Rules

### Frontend
- Full name cannot be empty
- Email cannot be empty
- Email must match a valid format

### Backend
- Full name is required
- Email is required
- Email format is validated
- Email must be unique

## Expected Status Codes

- `200` Success
- `201` Created
- `400` Validation error
- `404` Not found
- `409` Email conflict
- `500` Server error

## Notes

- The database table is created automatically from `db/init.sql`.
- The `email` column is defined as `UNIQUE`.
- The frontend uses a dedicated service layer for API requests.
- The backend is split into route, controller, service, middleware, and utility layers.

## Screenshots

| Screenshot | Description |
|------------|-------------|
| `01-docker-compose-success.png` | Docker Compose build and container startup |
| `02-docker-shutdown-logs.png` | Container shutdown logs |
| `03-frontend-shutdown.png` | Frontend client shutdown sequence |
| `04-registration-page.png` | Registration form and assignment checklist |
| `05-people-list.png` | People list with search and CRUD actions |
| `06-status-page.png` | System status (API, database, record count) |
| `07-edit-person-modal.png` | Edit person modal form |
| `08-people-list-empty.png` | Empty state of people list |

## Submission

You can submit:
- The GitHub repository link
- This README file
- Screenshots in the `screenshots/` folder
