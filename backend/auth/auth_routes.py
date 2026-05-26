from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from passlib.context import CryptContext

from backend.auth.auth_service import create_token
from backend.database.db import SessionLocal
from backend.database.models import User

router = APIRouter()

# Password hashing
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# =========================
# REQUEST MODEL
# =========================
class UserRequest(BaseModel):
    username: str
    password: str


# =========================
# REGISTER
# =========================
@router.post("/register")
def register(user: UserRequest):

    db = SessionLocal()

    # Check existing user
    existing_user = db.query(User).filter(
        User.username == user.username
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    # Hash password
    hashed_password = pwd_context.hash(user.password)

    # Create user
    new_user = User(
        username=user.username,
        password=hashed_password
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "User created successfully"
    }


# =========================
# LOGIN
# =========================
@router.post("/login")
def login(user: UserRequest):

    db = SessionLocal()

    try:

        existing_user = db.query(User).filter(
            User.username == user.username
        ).first()

        # USER CHECK
        if not existing_user:

            raise HTTPException(
                status_code=400,
                detail="Invalid username"
            )

        # PASSWORD CHECK
        if not pwd_context.verify(
            user.password,
            existing_user.password
        ):

            raise HTTPException(
                status_code=400,
                detail="Wrong password"
            )

        # TOKEN
        token = create_token({

            "user": existing_user.username,

            "role": existing_user.role,

            "user_id": existing_user.id

        })

        print("LOGIN USER ID:", existing_user.id)

        # RETURN
        return {

            "access_token": token,

            "role": existing_user.role,

            "user_id": existing_user.id,

            "username": existing_user.username

        }

    finally:

        db.close()