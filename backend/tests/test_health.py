"""
Health & Root Endpoint Tests.
"""


def test_root_endpoint(client):
    """Test that the root endpoint returns a welcome message."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "Welcome to Enterprise AI Research Assistant" in data["message"]
    assert "version" in data
    assert data["docs"] == "/docs"


def test_health_endpoint(client):
    """Test that /health returns online status with database info."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"
    assert "timestamp" in data
    assert data["database"] == "connected"
