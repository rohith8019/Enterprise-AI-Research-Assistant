"""
Pytest Configuration and Fixtures.

WHY THIS FILE EXISTS:
Tests need their OWN database so they don't accidentally modify or
delete your development data. This file:

1. Creates a separate test database connection
2. Creates all tables before each test
3. Drops all tables after each test (clean slate)
4. Overrides FastAPI's get_db() dependency to use the test database

HOW IT WORKS:
When pytest runs, it automatically finds and loads conftest.py.
The fixtures defined here are available to ALL test files.
"""

import os

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db.base import Base
from app.db.session import get_db
from app.main import app

# ─── Test Database URL ────────────────────────────────────────────
# Use a separate test database to avoid touching development data.
# You can override this with the TEST_DATABASE_URL environment variable.
TEST_DATABASE_URL = os.getenv(
    "TEST_DATABASE_URL",
    "postgresql+psycopg://postgres:password@localhost:5432/enterprise_ai_research_test",
)

# Create a separate engine and session factory for tests
test_engine = create_engine(TEST_DATABASE_URL, echo=False)
TestSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=test_engine,
)


@pytest.fixture(autouse=True)
def setup_test_database():
    """
    Automatically runs before and after EVERY test.

    Before each test: Creates all tables (papers, etc.)
    After each test:  Drops all tables (clean slate for next test)

    This ensures each test starts with an empty database.
    """
    Base.metadata.create_all(bind=test_engine)
    yield
    Base.metadata.drop_all(bind=test_engine)


@pytest.fixture
def client(setup_test_database):
    """
    Provides a FastAPI test client that uses the TEST database.

    HOW IT WORKS:
    - We override FastAPI's get_db() dependency to return test sessions
    - This means all routes will use the test database instead of dev database
    - After the test, we clear the override
    """

    def override_get_db():
        db = TestSessionLocal()
        try:
            yield db
        finally:
            db.close()

    # Override the real get_db with our test version
    app.dependency_overrides[get_db] = override_get_db

    yield TestClient(app)

    # Clean up: remove the override
    app.dependency_overrides.clear()
