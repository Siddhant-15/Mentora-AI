from sqlalchemy import Column, Integer, String, Enum
from ..database import Base
import enum

class RoleEnum(str, enum.Enum):
    jobseeker = "jobseeker"
    recruiter = "recruiter"
    admin = "admin"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    role = Column(Enum(RoleEnum), default="jobseeker")
