from fastapi.testclient import TestClient
from sqlmodel import Session
from app.core.security import get_password_hash
from app.models.user import User
from app.models.task import Task
import random
import string

def random_lower_string() -> str:
    return "".join(random.choices(string.ascii_lowercase, k=32))

def create_test_user_and_token(client: TestClient, session: Session):
    username = random_lower_string()
    password = random_lower_string()
    hashed_password = get_password_hash(password)
    user = User(username=username, hashed_password=hashed_password)
    session.add(user)
    session.commit()
    session.refresh(user)

    response = client.post(
        "/api/auth/token",
        data={"username": username, "password": password},
    )
    token = response.json()["access_token"]
    return user, token

def test_create_task(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    title = random_lower_string()
    description = random_lower_string()
    response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": title, "description": description},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == title
    assert data["description"] == description
    assert data["owner_id"] == user.id

def test_read_tasks(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    # Create a task for this user
    task1_title = random_lower_string()
    client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": task1_title},
    )
    # Create another task for another user (should not be returned)
    user2, token2 = create_test_user_and_token(client, session)
    task2_title = random_lower_string()
    client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token2}"},
        json={"title": task2_title},
    )

    response = client.get(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == task1_title
    assert data[0]["owner_id"] == user.id

def test_read_task(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    response = client.get(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == task_id
    assert data["title"] == task_title

def test_read_task_not_found(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    response = client.get(
        "/api/tasks/999",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 404

def test_read_task_unauthorized(client: TestClient, session: Session):
    user1, token1 = create_test_user_and_token(client, session)
    user2, token2 = create_test_user_and_token(client, session)
    
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token1}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    response = client.get(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token2}"}, # Try to read with another user's token
    )
    assert response.status_code == 403

def test_update_task(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    updated_title = random_lower_string()
    response = client.patch(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": updated_title, "completed": True},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == task_id
    assert data["title"] == updated_title
    assert data["completed"] is True

def test_update_task_unauthorized(client: TestClient, session: Session):
    user1, token1 = create_test_user_and_token(client, session)
    user2, token2 = create_test_user_and_token(client, session)
    
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token1}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    updated_title = random_lower_string()
    response = client.patch(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token2}"}, # Try to update with another user's token
        json={"title": updated_title, "completed": True},
    )
    assert response.status_code == 403

def test_delete_task(client: TestClient, session: Session):
    user, token = create_test_user_and_token(client, session)
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    response = client.delete(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200

    # Verify task is deleted
    response = client.get(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 404

def test_delete_task_unauthorized(client: TestClient, session: Session):
    user1, token1 = create_test_user_and_token(client, session)
    user2, token2 = create_test_user_and_token(client, session)
    
    task_title = random_lower_string()
    create_response = client.post(
        "/api/tasks/",
        headers={"Authorization": f"Bearer {token1}"},
        json={"title": task_title},
    )
    task_id = create_response.json()["id"]

    response = client.delete(
        f"/api/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token2}"}, # Try to delete with another user's token
    )
    assert response.status_code == 403
