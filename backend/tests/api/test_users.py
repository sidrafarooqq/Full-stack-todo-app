from fastapi.testclient import TestClient
from sqlmodel import Session
from app.core.config import settings
import random
import string

def random_lower_string() -> str:
    return "".join(random.choices(string.ascii_lowercase, k=32))

def test_create_user(client: TestClient, session: Session):
    username = random_lower_string()
    password = random_lower_string()
    response = client.post(
        "/api/users/",
        json={"username": username, "password": password},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == username
    assert "id" in data
