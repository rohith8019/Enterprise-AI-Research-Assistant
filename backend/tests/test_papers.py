"""
Paper API Integration Tests.

These tests verify that the paper CRUD operations work correctly
with the PostgreSQL database backend.

Each test starts with an EMPTY database (thanks to conftest.py fixtures).
"""


def test_paper_crud_flow(client):
    """Test the complete create-read-delete lifecycle of a paper."""

    # 1. Get all papers initially (should be empty)
    get_res = client.get("/papers")
    assert get_res.status_code == 200
    assert isinstance(get_res.json(), list)
    assert len(get_res.json()) == 0

    # 2. Create a new paper
    paper_payload = {
        "title": "Attention Is All You Need",
        "author": "Vaswani et al.",
        "year": 2017,
        "abstract": "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks.",
    }
    create_res = client.post("/papers", json=paper_payload)
    assert create_res.status_code == 201
    created_paper = create_res.json()
    assert created_paper["title"] == paper_payload["title"]
    assert created_paper["author"] == paper_payload["author"]
    assert created_paper["year"] == paper_payload["year"]
    assert created_paper["abstract"] == paper_payload["abstract"]
    assert "id" in created_paper
    assert "created_at" in created_paper

    paper_id = created_paper["id"]

    # 3. Retrieve created paper by ID
    get_by_id_res = client.get(f"/papers/{paper_id}")
    assert get_by_id_res.status_code == 200
    assert get_by_id_res.json()["id"] == paper_id

    # 4. Verify count incremented
    get_res_after = client.get("/papers")
    assert get_res_after.status_code == 200
    assert len(get_res_after.json()) == 1

    # 5. Delete paper by ID
    del_res = client.delete(f"/papers/{paper_id}")
    assert del_res.status_code == 200
    assert f"Paper with ID {paper_id} successfully deleted" in del_res.json()["message"]

    # 6. Verify 404 after deletion
    get_404_res = client.get(f"/papers/{paper_id}")
    assert get_404_res.status_code == 404

    del_404_res = client.delete(f"/papers/{paper_id}")
    assert del_404_res.status_code == 404


def test_paper_validation_errors(client):
    """Test that Pydantic validation catches invalid input."""

    # Invalid publication year (below minimum 1800)
    invalid_payload = {
        "title": "Invalid Year Paper",
        "author": "John Doe",
        "year": 1700,
    }
    res = client.post("/papers", json=invalid_payload)
    assert res.status_code == 422  # Unprocessable Entity


def test_get_nonexistent_paper_returns_404(client):
    """Test that requesting a non-existent paper returns 404."""
    res = client.get("/papers/99999")
    assert res.status_code == 404
    assert "not found" in res.json()["detail"].lower()


def test_create_paper_without_abstract(client):
    """Test that abstract is truly optional."""
    payload = {
        "title": "A Paper Without Abstract",
        "author": "Jane Smith",
        "year": 2023,
    }
    res = client.post("/papers", json=payload)
    assert res.status_code == 201
    data = res.json()
    assert data["abstract"] is None


def test_create_multiple_papers(client):
    """Test creating multiple papers and retrieving all of them."""
    papers = [
        {"title": "Paper One", "author": "Author A", "year": 2020},
        {"title": "Paper Two", "author": "Author B", "year": 2021},
        {"title": "Paper Three", "author": "Author C", "year": 2022},
    ]
    for p in papers:
        res = client.post("/papers", json=p)
        assert res.status_code == 201

    # Verify all three are returned
    get_res = client.get("/papers")
    assert get_res.status_code == 200
    assert len(get_res.json()) == 3
