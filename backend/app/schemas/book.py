from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class BookBase(BaseModel):
    title: str
    author: str
    has_physical: bool = False
    has_digital: bool = False
    current_page: int = 0
    total_pages: int = 0
    notes: Optional[str] = None
    cover_url: Optional[str] = None
    status: str = "unread"


class BookCreate(BookBase):
    pass


class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    has_physical: Optional[bool] = None
    has_digital: Optional[bool] = None
    current_page: Optional[int] = None
    total_pages: Optional[int] = None
    notes: Optional[str] = None
    cover_url: Optional[str] = None
    status: Optional[str] = None


class BookResponse(BookBase):
    id: int
    owner_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
