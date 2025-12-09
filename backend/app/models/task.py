from typing import Optional
from sqlmodel import Field, SQLModel, Relationship
from app.models.user import User

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    description: Optional[str] = None
    completed: bool = False
    
    owner_id: Optional[int] = Field(default=None, foreign_key="user.id")
    owner: Optional[User] = Relationship(back_populates="tasks")

# Add the relationship to the User model
User.tasks = Relationship(back_populates="owner", sa_relationship_kwargs={"cascade": "all, delete-orphan"})
