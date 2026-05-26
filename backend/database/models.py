from sqlalchemy import Column, Integer, String, Text, Float

from backend.database.db import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    username = Column(String, unique=True)
    password = Column(String)
    role = Column(String)  # employer / candidate


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True)

    company = Column(String)

    job_title = Column(String)

    description = Column(Text)

    generated_description = Column(Text)

    skills = Column(Text)

    experience = Column(String)

    salary = Column(String)

    location = Column(String)

    employment_type = Column(String)

    status = Column(String)

    embedding = Column(Text)

    user_id = Column(Integer)


class CandidateCV(Base):
    __tablename__ = "candidate_cvs"

    id = Column(Integer, primary_key=True)

    user_id = Column(Integer)

    extracted_skills = Column(Text)

    experience = Column(String)

    education = Column(Text)

    projects = Column(Text)

    embedding = Column(Text)


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True)

    job_id = Column(Integer)

    user_id = Column(Integer)

    match_score = Column(Float)

    match_reason = Column(Text)

    status = Column(String, default="PENDING")