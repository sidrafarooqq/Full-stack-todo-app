from sqlmodel import create_engine, Session, SQLModel
from app.core.config import settings


# Use sqlmodel.create_engine (avoid importing sqlalchemy.create_engine which
# would shadow the sqlmodel version). sqlmodel's create_engine configures
# the engine correctly for SQLModel/SQLAlchemy usage in this project.
engine = create_engine(settings.DATABASE_URL, echo=True)

def init_db():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
