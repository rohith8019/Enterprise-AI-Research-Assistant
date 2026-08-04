from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_about_endpoint():
    response = client.get("/about")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Enterprise AI Research Assistant"
    assert data["version"] == "1.0.0"
    assert "description" in data
