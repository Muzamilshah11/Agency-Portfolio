import os
import jwt
from datetime import datetime
from typing import Optional
from fastapi import HTTPException, Security, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from models import User

load_dotenv()

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "your-secret-key")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")

security = HTTPBearer(auto_error=False)


class AuthError(Exception):
    """Custom authentication error"""
    pass


def decode_jwt_token(token: str) -> dict:
    """
    Decode and validate a JWT token.
    
    Args:
        token: The JWT token string
        
    Returns:
        Dictionary containing the decoded payload
        
    Raises:
        AuthError: If token is invalid or expired
    """
    try:
        payload = jwt.decode(
            token,
            JWT_SECRET_KEY,
            algorithms=[JWT_ALGORITHM],
            options={"verify_exp": True}
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise AuthError("Token has expired")
    except jwt.InvalidTokenError:
        raise AuthError("Invalid token")
    except Exception as e:
        raise AuthError(f"Token validation error: {str(e)}")


def extract_token_from_header(authorization: str) -> str:
    """
    Extract JWT token from Authorization header.
    
    Args:
        authorization: The full Authorization header value
        
    Returns:
        The JWT token string
        
    Raises:
        AuthError: If header format is invalid
    """
    if not authorization:
        raise AuthError("Authorization header missing")
    
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise AuthError("Invalid authorization header format. Expected 'Bearer <token>'")
    
    return parts[1]


async def get_current_user(
    request: Request,
    credentials: Optional[HTTPAuthorizationCredentials] = Security(security)
) -> User:
    """
    FastAPI dependency to get the current authenticated user.
    
    Usage:
        @app.get("/protected")
        async def protected_endpoint(current_user: User = Depends(get_current_user)):
            return {"user_id": current_user.id}
    
    Args:
        request: FastAPI request object
        credentials: HTTP Bearer credentials
        
    Returns:
        User object with id and email
        
    Raises:
        HTTPException: 401 if authentication fails
    """
    # Try to get token from credentials first
    token = None
    if credentials:
        token = credentials.credentials
    else:
        # Fallback to header parsing for flexibility
        authorization = request.headers.get("Authorization")
        if authorization:
            try:
                token = extract_token_from_header(authorization)
            except AuthError:
                pass
    
    if not token:
        raise HTTPException(
            status_code=401,
            detail="Authentication required. Please provide a valid JWT token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    try:
        payload = decode_jwt_token(token)
    except AuthError as e:
        raise HTTPException(
            status_code=401,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Extract user information from token payload
    user_id = payload.get("sub") or payload.get("id") or payload.get("user_id")
    email = payload.get("email", "")
    
    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid token: user identifier missing",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return User(id=str(user_id), email=email)


async def get_current_user_optional(
    request: Request,
    credentials: Optional[HTTPAuthorizationCredentials] = Security(security)
) -> Optional[User]:
    """
    Get current user if authenticated, otherwise return None.
    For endpoints that work both with and without authentication.
    """
    try:
        return await get_current_user(request, credentials)
    except HTTPException:
        return None
