# Enterprise AI Research Assistant

An enterprise-grade AI system for batch research paper analysis, synthesis, literature review generation, and knowledge extraction across large document libraries.

---

## Project Structure

```
Enterprise-AI-Research-Assistant/
├── backend/
│   ├── app/
│   │   ├── core/         # Configuration & Logging
│   │   ├── models/       # Entity Data Models
│   │   ├── routes/       # API Endpoint Routers (Health, About, Papers)
│   │   ├── schemas/      # Pydantic Schemas & Validation
│   │   ├── services/     # Business Logic & Memory Store
│   │   ├── utils/        # Utility Functions
│   │   └── main.py       # FastAPI Application Factory & Main Entrypoint
│   ├── tests/            # Automated Pytest Suite
│   ├── .env              # Environment Configuration
│   └── requirements.txt  # Python Dependencies
├── datasets/             # Research PDF Datasets
├── docs/                 # Documentation & System Design Architecture
├── frontend/             # User Interface (Web App)
├── notebooks/            # Jupyter Exploratory Notebooks
└── README.md
```

---

## Backend Quickstart (Version 1)

### 1. Set Up Virtual Environment
```bash
cd backend
python -m venv .venv
# On Windows PowerShell:
.\.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run FastAPI Application Server
```bash
uvicorn app.main:app --reload
```
Open your browser and navigate to:
- **Interactive OpenAPI Documentation**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **Alternative ReDoc Documentation**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

### 4. Run Test Suite
```bash
pytest
```

---

## API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root Welcome Endpoint |
| `GET` | `/health` | Application Health & Status |
| `GET` | `/about` | Project Metadata & Version Info |
| `GET` | `/papers` | Retrieve all research papers |
| `GET` | `/papers/{id}` | Retrieve a specific paper by ID |
| `POST` | `/papers` | Create a new research paper record |
| `DELETE` | `/papers/{id}` | Delete a paper by ID |