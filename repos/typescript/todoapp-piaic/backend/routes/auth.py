"""
Authentication routes for health check and better-auth proxy.
Main authentication is handled by Better Auth in the frontend,
but we provide some utility endpoints here.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from auth_middleware import get_current_user
from models import User

router = APIRouter(prefix="/api/auth", tags=["auth"])


class HealthResponse(BaseModel):
    status: str
    message: str


class UserResponse(BaseModel):
    id: str
    email: str


@router.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """
    Health check endpoint for the authentication system.
    """
    return HealthResponse(
        status="ok",
        message="Authentication service is running"
    )


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(
    current_user: User = Depends(get_current_user)
) -> UserResponse:
    """
    Get information about the currently authenticated user.
    """
    return UserResponse(
        id=current_user.id,
        email=current_user.email
    )
