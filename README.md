# Campus Placement Tracker

A full-stack MERN application that helps students manage and track their campus placement applications in one place.

## Overview

Campus Placement Tracker is a web-based application designed to simplify the placement application management process. Students can record companies they have applied to, monitor recruitment progress, update application statuses, and manage their placement journey through a centralized dashboard.

## Features

- **Dashboard:** View total applications, interviews, assessments, and selections.
- **Add Applications:** Record company names, job roles, and application statuses.
- **View Applications:** Display all placement applications in a structured table.
- **Edit Applications:** Update company details and application status.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search:** Search applications by company name or job role.
- **Filter:** Filter applications by recruitment status.
- **Form Validation:** Prevent empty and whitespace-only submissions.
- **Error Handling:** Display errors when the backend is unavailable.
- **Database Persistence:** Store application details in MongoDB.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| API | REST API |
| Version Control | Git, GitHub |

## Application Architecture

The application follows a three-layer MERN architecture.

1. **Frontend:** React provides the user interface and handles user interactions.
2. **Backend:** Node.js and Express.js handle API requests and application logic.
3. **Database:** MongoDB stores placement application records.

### Data Flow

React Frontend → Express REST API → Mongoose → MongoDB

The backend processes requests and returns responses to the React frontend, which updates the interface accordingly.

## Project Structure

```text
CampusPlacementTracker/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationList.jsx
│   │   │   └── StatsSummary.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── Application.js
│   │
│   ├── routes/
│   │   └── applicationRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/HARISUDHAN45/Campus-Placement-Tracker.git
cd CampusPlacementTracker
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Do not upload your `.env` file or database credentials to GitHub.

### 4. Start the Backend

From the project root:

```bash
node server/server.js
```

The backend runs on:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

Keep both frontend and backend terminals running.

## REST API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| GET | `/:id` | Retrieve an application by ID |
| POST | `/` | Create a new application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

### Application Statuses

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Testing

The following functionality has been manually tested:

- Creating placement applications.
- Retrieving application records.
- Updating application details.
- Deleting application records.
- Searching by company and job role.
- Filtering by application status.
- Dashboard statistics.
- Required-field and whitespace validation.
- MongoDB data persistence.
- Handling backend connection failures.

## Known Limitations

- The application currently uses a local development frontend and backend.
- Authentication and individual student accounts are not implemented.
- Application records are not separated by user.
- Interview scheduling and automated notifications are not implemented.
- The application has not yet been deployed to production.

## Future Enhancements

- Student authentication and authorization.
- Interview date and reminder management.
- Resume and document management.
- Placement analytics and reports.
- Cloud deployment.

## AI-Assisted Development – Code0

Code0 was used as an AI-assisted development tool during the development of this project. It helped review the codebase, identify potential improvements, and evaluate frontend, backend, and API implementation.

### Code0 Activities

The following activities were performed using Code0:

1. **React Component Review:** Reviewed the main React application component and identified opportunities for component separation and UI improvements.
2. **Frontend Application Review:** Evaluated frontend functionality, component structure, state management, and user interactions.
3. **Backend Code Review:** Reviewed Express server configuration, API routes, MongoDB schema, and backend error handling.
4. **Frontend Component Review:** Reviewed individual React components, form validation, API integration, and application management functionality.
5. **API Testing and Error Handling Review:** Evaluated API behavior for invalid inputs, database errors, and backend connection failures.

### Activity Documentation

For detailed prompts, activity descriptions, and screenshots of Code0 interactions, refer to:

[View Code0 Development Activity Log](client/src/CODE0_ACTIVITY_LOG.md)

## Author

**Harisudhan S**

Electronics and Communication Engineering

GitHub: [HARISUDHAN45](https://github.com/HARISUDHAN45)

![Dashboard](client/src/screenshots/dashboard.png)
![Applications](client/src/screenshots/applications.png)
![Add Application](client/src/screenshots/add-application.png)

