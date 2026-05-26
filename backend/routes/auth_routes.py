from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import SessionLocal
from models import User
from passlib.context import CryptContext

# ================= ROUTER =================
router = APIRouter()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ================= REQUEST MODEL =================
class UserRequest(BaseModel):
    username: str
    password: str
    role: str = "candidate"   # default role


# ================= CREATE TOKEN FUNCTION (assumed exists) =================
def create_token(data: dict):
    # keep your existing JWT logic here
    return data


# ================= REGISTER =================
@router.post("/register")
def register(user: UserRequest):

    db = SessionLocal()

    try:

        existing_user = db.query(User).filter(
            User.username == user.username
        ).first()

        if existing_user:
            raise HTTPException(
                status_code=400,
                detail="User already exists"
            )

        hashed_password = pwd_context.hash(user.password)

        new_user = User(
            username=user.username,
            password=hashed_password,
            role=user.role   # ✅ NEW FIELD ADDED
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        token = create_token({
            "user": user.username,
            "role": user.role,     # ✅ include role in token
            "user_id": new_user.id
        })

        return {
    "message": "User created successfully",
    "access_token": token,
    "role": user.role,
    "user_id": new_user.id
}

    finally:
        db.close()


# ================= LOGIN =================
@router.post("/login")
def login(user: UserRequest):

    db = SessionLocal()

    try:

        existing_user = db.query(User).filter(
            User.username == user.username
        ).first()

        if not existing_user:
            raise HTTPException(
                status_code=400,
                detail="Invalid username"
            )

        if not pwd_context.verify(
            user.password,
            existing_user.password
        ):
            raise HTTPException(
                status_code=400,
                detail="Wrong password"
            )

        token = create_token({
            "user": existing_user.username,
            "role": existing_user.role,   # ✅ IMPORTANT
            "user_id": existing_user.id
        })

        return {
    "access_token": token,
    "role": existing_user.role,
    "username": existing_user.username,
    "user_id": existing_user.id
}


    finally:
        db.close()