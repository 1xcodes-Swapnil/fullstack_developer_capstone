# Dealership Management & Reviews Platform

A full-stack web application developed as part of the IBM Full Stack Software Developer Capstone Project. The platform allows users to explore car dealerships, view dealership information, browse customer reviews, and submit reviews through a web-based interface.

## Overview

The application combines a React frontend with Django backend services and an Express.js API connected to MongoDB. It demonstrates full-stack application development, REST API integration, database management, authentication, and service-based architecture.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS, Bootstrap |
| Backend | Python, Django, Django REST/API views |
| API Service | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Development | IBM Cloud IDE (Theia), Git, GitHub |
| Deployment | Docker, IBM Code Engine (where configured) |
| CI | GitHub Actions, Flake8, JSHint |

## Key Features

- **Dealership Directory:** Browse available car dealerships.
- **Dealership Details:** Retrieve information about individual dealerships.
- **State-Based Search:** Filter dealerships by state.
- **Customer Reviews:** Retrieve and display dealership reviews.
- **Review Submission:** Submit customer feedback and vehicle purchase details.
- **User Authentication:** Login and registration interface.
- **Frontend Integration:** React interface served through Django.
- **REST API Integration:** Connect frontend and backend services.
- **MongoDB Persistence:** Store dealership and review information.
- **Containerization:** Run the Express/MongoDB services using Docker Compose.
- **Code Quality Checks:** Automated Python and JavaScript linting through GitHub Actions.

## Project Structure

```text
fullstack_developer_capstone/
│
├── .github/
│   └── workflows/
│       └── lint.yml
│
├── server/
│   ├── djangoproj/
│   │   ├── settings.py
│   │   └── urls.py
│   │
│   ├── djangoapp/
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── models.py
│   │
│   ├── database/
│   │   ├── app.js
│   │   ├── dealership.js
│   │   ├── review.js
│   │   ├── Dockerfile
│   │   ├── docker-compose.yml
│   │   ├── package.json
│   │   └── data/
│   │
│   ├── frontend/
│   │   ├── public/
│   │   ├── src/
│   │   ├── package.json
│   │   └── build/
│   │
│   └── manage.py
│
└── README.md
```

## Getting Started

### Prerequisites

- Python 3
- Node.js and npm
- Docker and Docker Compose
- Git

### 1. Clone the repository

```bash
git clone https://github.com/1xcodes-Swapnil/fullstack_developer_capstone.git

cd fullstack_developer_capstone
```

### 2. Set up the Django backend

```bash
cd server

python3 -m venv djangoenv
```

Activate the environment:

**Linux/macOS:**
```bash
source djangoenv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python3 manage.py migrate
```

Start the Django development server:

```bash
python3 manage.py runserver 0.0.0.0:8000
```

The Django application runs on port `8000`.

### 3. Start the Express and MongoDB services

Open another terminal:

```bash
cd server/database
```

Build and start the Docker services:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

View API logs:

```bash
docker compose logs --tail=60 api
```

The Express API runs on port `3030`, while MongoDB uses port `27017`.

### 4. Start the React frontend

Open another terminal:

```bash
cd server/frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm start
```

The React development server starts using the configured development port.

To create a production build:

```bash
npm run build
```

## API Endpoints

### Django API

| Endpoint | Description |
|---|---|
| `/get_dealers` | Retrieve dealerships |
| `/get_dealers/<state>` | Retrieve dealerships by state |
| `/dealer/<dealer_id>` | Retrieve dealership details |
| `/reviews/dealer/<dealer_id>` | Retrieve dealership reviews |
| `/add_review` | Submit a dealership review |
| `/about/` | About page |
| `/contact/` | Contact page |
| `/login/` | Login interface |

### Express/MongoDB API

Base URL: `http://localhost:3030`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/fetchReviews` | Fetch all reviews |
| GET | `/fetchReviews/dealer/:id` | Fetch reviews by dealership |
| GET | `/fetchDealers` | Fetch all dealerships |
| GET | `/fetchDealers/:state` | Fetch dealerships by state |
| GET | `/fetchDealer/:id` | Fetch dealership by ID |
| POST | `/insert_review` | Insert a customer review |

## Testing the API

Check the Express API:

```bash
curl http://localhost:3030/
```

Retrieve dealerships:

```bash
curl http://localhost:3030/fetchDealers
```

Retrieve reviews:

```bash
curl http://localhost:3030/fetchReviews
```

Check the Django login interface:

```bash
curl http://localhost:8000/login/
```

## CI and Code Quality

The repository includes a GitHub Actions workflow for automated code quality checks.

The workflow checks:

- Python code using Flake8.
- JavaScript code using JSHint.
- Changes pushed to the configured GitHub branches.

## Deployment

The React frontend can be deployed as a static website using GitHub Pages.

The backend services require separate hosting:

- Django backend: Python-compatible hosting.
- Express API: Node.js-compatible hosting.
- MongoDB: MongoDB hosting or a persistent database service.

GitHub Pages does not host Django, Express, or MongoDB services.

## Learning Outcomes

This project demonstrates practical experience with:

- Full-stack web application development.
- React component-based frontend development.
- Django backend development.
- REST API creation and integration.
- MongoDB database operations using Mongoose.
- Docker and multi-container application setup.
- Git version control and GitHub workflows.
- Automated linting and CI using GitHub Actions.

## Author

**Swapnil Mukherjee**

B.Tech – Computer Engineering

GitHub: [1xcodes-Swapnil](https://github.com/1xcodes-Swapnil)

---

*Developed as part of the IBM Full Stack Software Developer Capstone Project.*
