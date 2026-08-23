# Enterprise AI Research Assistant

An enterprise-grade AI system for batch research paper analysis, synthesis, literature review generation, and knowledge extraction across large document libraries.

---

## Project Structure

```
Enterprise-AI-Research-Assistant/
├── backend/
│   ├── alembic/          # Database Migration Scripts
│   ├── app/
│   │   ├── core/         # Configuration & Logging
│   │   ├── db/           # Database Engine & Session Management
│   │   ├── models/       # SQLAlchemy ORM Models
│   │   ├── routes/       # API Endpoints (Health, Papers)
│   │   ├── schemas/      # Pydantic Schemas & Validation
│   │   ├── services/     # Business Logic
│   │   └── main.py       # FastAPI Application Factory
│   ├── tests/            # Automated Pytest Suite
│   ├── .env.example      # Environment Configuration Template
│   └── requirements.txt  # Python Dependencies
├── frontend/             # React User Interface (Vite, TailwindCSS)
├── docker-compose.yml    # PostgreSQL + pgvector infrastructure
└── README.md
```

---

## Architecture: Version 3

This project is currently at **Version 3** of its development roadmap.

**Tech Stack:**
- **Frontend:** React 18, Vite, TailwindCSS, Axios
- **Backend:** FastAPI, Pydantic v2, SQLAlchemy 2.0
- **Database:** PostgreSQL 16 with `pgvector` extension
- **Migrations:** Alembic

---

## Quickstart

The entire application (Database, Backend, and Frontend) is fully dockerized.

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 1. Start the Application

Simply run the startup script:

**On Windows:**
Double-click `start.bat` or run:
```bash
.\start.bat
```

*(This will silently build and start the containers, and automatically open your web browser.)*

### 2. Access the Application

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **Backend API Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)
- **Database:** `localhost:5432` (User: `postgres`, Pass: `postgres`)

---

## Running Tests

The backend uses a separate test database to ensure your development data is safe.

```bash
# 1. Create the test database
docker exec -it enterprise_ai_db psql -U postgres -c "CREATE DATABASE enterprise_ai_research_test;"

# 2. Run the test suite
cd backend
pytest -v
```

---

## API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root Welcome |
| `GET` | `/health` | Application Health & Database Status |
| `GET` | `/papers` | Retrieve all research papers |
| `GET` | `/papers/{id}` | Retrieve a specific paper by ID |
| `POST` | `/papers` | Create a new research paper record |
| `DELETE` | `/papers/{id}` | Delete a paper by ID |