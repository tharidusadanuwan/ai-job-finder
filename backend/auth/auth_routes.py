from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from passlib.context import CryptContext

from backend.auth.auth_service import create_token
from backend.database.db import SessionLocal
from backend.database.models import User


router = APIRouter()


# ============================================================
# PASSWORD HASHING
# ============================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# ============================================================
# REQUEST MODEL
# ============================================================

class UserRequest(BaseModel):

    username: str
    password: str


# ============================================================
# REGISTER
# ============================================================

@router.post("/register")
def register(user: UserRequest):

    db = SessionLocal()

    try:

        # ----------------------------------------------------
        # CLEAN INPUT
        # ----------------------------------------------------

        username = user.username.strip()
        password = user.password.strip()

        if not username:
            raise HTTPException(
                status_code=400,
                detail="Username is required"
            )

        if not password:
            raise HTTPException(
                status_code=400,
                detail="Password is required"
            )

        if len(password) < 6:
            raise HTTPException(
                status_code=400,
                detail="Password must be at least 6 characters"
            )

        # ----------------------------------------------------
        # CHECK EXISTING USER
        # ----------------------------------------------------

        existing_user = (
            db.query(User)
            .filter(User.username == username)
            .first()
        )

        if existing_user:

            raise HTTPException(
                status_code=400,
                detail="User already exists"
            )

        # ----------------------------------------------------
        # HASH PASSWORD
        # ----------------------------------------------------

        hashed_password = pwd_context.hash(password)

        # ----------------------------------------------------
        # CREATE USER
        # ----------------------------------------------------

        new_user = User(
            username=username,
            password=hashed_password,
            role="candidate"
        )

        db.add(new_user)

        db.commit()

        # Refresh so SQLAlchemy gets the generated ID
        db.refresh(new_user)

        # ----------------------------------------------------
        # CREATE TOKEN
        # ----------------------------------------------------

        token = create_token({
            "user": new_user.username,
            "role": new_user.role,
            "user_id": new_user.id
        })

        print(
            "REGISTERED USER:",
            new_user.username,
            "ID:",
            new_user.id,
            "ROLE:",
            new_user.role
        )

        # ----------------------------------------------------
        # RETURN
        # ----------------------------------------------------

        return {

            "message": "User created successfully",

            # Main token name
            "access_token": token,

            # Compatibility with frontend code
            "token": token,

            "role": new_user.role,

            "user_id": new_user.id,

            "username": new_user.username

        }

    except HTTPException:

        db.rollback()

        raise

    except Exception as error:

        db.rollback()

        print(
            "REGISTER ERROR:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail="Registration failed"
        )

    finally:

        db.close()


# ============================================================
# LOGIN
# ============================================================

@router.post("/login")
def login(user: UserRequest):

    db = SessionLocal()

    try:

        # ----------------------------------------------------
        # CLEAN INPUT
        # ----------------------------------------------------

        username = user.username.strip()
        password = user.password.strip()

        if not username:
            raise HTTPException(
                status_code=400,
                detail="Username is required"
            )

        if not password:
            raise HTTPException(
                status_code=400,
                detail="Password is required"
            )

        # ----------------------------------------------------
        # FIND USER
        # ----------------------------------------------------

        existing_user = (
            db.query(User)
            .filter(User.username == username)
            .first()
        )

        if not existing_user:

            raise HTTPException(
                status_code=400,
                detail="Invalid username or password"
            )

        # ----------------------------------------------------
        # PASSWORD CHECK
        # ----------------------------------------------------

        password_valid = pwd_context.verify(
            password,
            existing_user.password
        )

        if not password_valid:

            raise HTTPException(
                status_code=400,
                detail="Invalid username or password"
            )

        # ----------------------------------------------------
        # ROLE FIX FOR OLD USERS
        # ----------------------------------------------------

        # Users created before this update may have NULL role.
        if not existing_user.role:

            existing_user.role = "candidate"

            db.commit()

            db.refresh(existing_user)

        # ----------------------------------------------------
        # CREATE JWT TOKEN
        # ----------------------------------------------------

        token = create_token({

            "user": existing_user.username,

            "role": existing_user.role,

            "user_id": existing_user.id

        })

        print(
            "LOGIN USER:",
            existing_user.username
        )

        print(
            "LOGIN USER ID:",
            existing_user.id
        )

        print(
            "LOGIN USER ROLE:",
            existing_user.role
        )

        # ----------------------------------------------------
        # RETURN
        # ----------------------------------------------------

        return {

            "message": "Login successful",

            # Main token
            "access_token": token,

            # Compatibility with frontend
            "token": token,

            "role": existing_user.role,

            "user_id": existing_user.id,

            "username": existing_user.username

        }

    except HTTPException:

        raise

    except Exception as error:

        print(
            "LOGIN ERROR:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail="Login failed"
        )

    finally:

        db.close()