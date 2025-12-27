from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.book import Book
from app.models.user import User
from app.schemas.book import BookCreate, BookUpdate, BookResponse
from app.auth import get_current_user

router = APIRouter(prefix="/api/books", tags=["books"])


@router.get("/", response_model=List[BookResponse])
def get_books(
    status: str = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Book).filter(Book.owner_id == current_user.id)
    if status:
        query = query.filter(Book.status == status)
    return query.order_by(Book.updated_at.desc()).all()


@router.post("/", response_model=BookResponse, status_code=status.HTTP_201_CREATED)
def create_book(
    book: BookCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_book = Book(**book.model_dump(), owner_id=current_user.id)
    db.add(db_book)
    db.commit()
    db.refresh(db_book)
    return db_book


@router.get("/{book_id}", response_model=BookResponse)
def get_book(
    book_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    book = db.query(Book).filter(
        Book.id == book_id,
        Book.owner_id == current_user.id
    ).first()
    if not book:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found"
        )
    return book


@router.put("/{book_id}", response_model=BookResponse)
def update_book(
    book_id: int,
    book_update: BookUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    book = db.query(Book).filter(
        Book.id == book_id,
        Book.owner_id == current_user.id
    ).first()
    if not book:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found"
        )

    update_data = book_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(book, key, value)

    db.commit()
    db.refresh(book)
    return book


@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_book(
    book_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    book = db.query(Book).filter(
        Book.id == book_id,
        Book.owner_id == current_user.id
    ).first()
    if not book:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found"
        )

    db.delete(book)
    db.commit()
    return None


@router.get("/stats/summary")
def get_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    total = db.query(Book).filter(Book.owner_id == current_user.id).count()
    reading = db.query(Book).filter(
        Book.owner_id == current_user.id,
        Book.status == "reading"
    ).count()
    completed = db.query(Book).filter(
        Book.owner_id == current_user.id,
        Book.status == "completed"
    ).count()
    physical = db.query(Book).filter(
        Book.owner_id == current_user.id,
        Book.has_physical == True
    ).count()
    digital = db.query(Book).filter(
        Book.owner_id == current_user.id,
        Book.has_digital == True
    ).count()

    return {
        "total": total,
        "reading": reading,
        "completed": completed,
        "unread": total - reading - completed,
        "physical": physical,
        "digital": digital
    }
