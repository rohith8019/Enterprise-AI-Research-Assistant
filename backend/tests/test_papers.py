
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_paper_crud_flow():
    # 1. Get all papers initially (empty)
    get_res = client.get("/papers")
    assert get_res.status_code == 200
    assert isinstance(get_res.json(), list)
    initial_count = len(get_res.json())

    # 2. Create a new paper
    paper_payload = {
        "title": "Attention Is All You Need",
        "author": "Vaswani et al.",
        "year": 2017,
        "abstract": "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks."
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
    assert len(get_res_after.json()) == initial_count + 1

    # 5. Delete paper by ID
    del_res = client.delete(f"/papers/{paper_id}")
    assert del_res.status_code == 200
    assert f"Paper with ID {paper_id} successfully deleted" in del_res.json()["message"]

    # 6. Verify 404 after deletion
    get_404_res = client.get(f"/papers/{paper_id}")
    assert get_404_res.status_code == 404

    del_404_res = client.delete(f"/papers/{paper_id}")
    assert del_404_res.status_code == 404

def test_paper_validation_errors():
    # Invalid publication year
    invalid_payload = {
        "title": "Invalid Year Paper",
        "author": "John Doe",
        "year": 1700
    }
    res = client.post("/papers", json=invalid_payload)
    assert res.status_code == 422  # Unprocessable Entity
