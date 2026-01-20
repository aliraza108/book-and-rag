# Quickstart: AI Textbook Platform

This guide provides instructions to set up and run the project locally.

## Prerequisites

*   Python 3.11+
*   Node.js 18+
*   Poetry (for Python dependency management)
*   Docker and Docker Compose (for running databases)

## 1. Backend Setup

The backend is a Python application using the FastAPI framework.

### Installation

1.  Navigate to the `backend/` directory:
    ```bash
    cd backend
    ```

2.  Install dependencies using Poetry:
    ```bash
    poetry install
    ```

### Running the Backend

1.  Set up the required environment variables. Create a `.env` file in the `backend/` directory:
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/textbook_db"
    QDRANT_URL="http://localhost:6333"
    OPENAI_API_KEY="your-openai-api-key"
    ```

2.  Start the local databases using Docker Compose. A `docker-compose.yml` file will be provided in the `backend/` directory.
    ```bash
    docker-compose up -d
    ```

3.  Run the FastAPI application:
    ```bash
    poetry run uvicorn src.main:app --reload
    ```

4.  The API will be available at `http://localhost:8000`. Interactive documentation can be found at `http://localhost:8000/docs`.

## 2. Frontend Setup

The frontend is a Docusaurus/React application.

### Installation

1.  Navigate to the `frontend/` directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies using npm or yarn:
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Frontend

1.  Start the development server:
    ```bash
    npm start
    # or
    yarn start
    ```

2.  The application will be available at `http://localhost:3000`.

## 3. Running Tests

### Backend Tests

From the `backend/` directory:
```bash
poetry run pytest
```

### Frontend Tests

From the `frontend/` directory:
```bash
npm test
# or
yarn test
```
