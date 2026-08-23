"""
About Endpoint Tests.
"""


def test_about_endpoint(client):
    """Test that /about returns project metadata."""
    response = client.get("/about")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Enterprise AI Research Assistant"
    assert "version" in data
    assert "description" in data
