from fastapi.testclient import TestClient
from sqlmodel import Session
from app.core.security import get_password_hash
from app.models.user import User
import random
import string

def random_lower_string() -> str:
    return "".join(random.choices(string.ascii_lowercase, k=32))

def test_login_for_access_token(client: TestClient, session: Session):
    username = random_lower_string()
    password = random_lower_string()
    hashed_password = get_password_hash(password)
    user = User(username=username, hashed_password=hashed_password)
    session.add(user)
    session.commit()

    response = client.post(
        "/api/auth/token",
        data={"username": username, "password": password},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
