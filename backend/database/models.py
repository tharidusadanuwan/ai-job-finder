from sqlalchemy import Column, Integer, String, Text, Float

from backend.database.db import Base


# =========================================================
# USER
# =========================================================

class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String,
        unique=True,
        nullable=False
    )

    password = Column(
        String,
        nullable=False
    )

    role = Column(
        String,
        nullable=False
    )


# =========================================================
# JOB
# =========================================================

class Job(Base):

    __tablename__ = "jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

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


# =========================================================
# CANDIDATE CV
# =========================================================

class CandidateCV(Base):

    __tablename__ = "candidate_cvs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(Integer)

    extracted_skills = Column(Text)

    experience = Column(String)

    education = Column(Text)

    projects = Column(Text)

    embedding = Column(Text)


# =========================================================
# APPLICATION
# =========================================================

class Application(Base):

    __tablename__ = "applications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(Integer)

    user_id = Column(Integer)

    match_score = Column(Float)

    match_reason = Column(Text)

    status = Column(
        String,
        default="PENDING"
    )