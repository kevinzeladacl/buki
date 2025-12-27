import React from 'react';
import {
  IonCard,
  IonCardContent,
  IonIcon,
  IonChip,
  IonProgressBar,
  IonButton,
  IonItemSliding,
  IonItem,
  IonItemOptions,
  IonItemOption,
} from '@ionic/react';
import {
  bookOutline,
  phonePortraitOutline,
  bookmarkOutline,
  checkmarkCircle,
  ellipsisHorizontal,
  createOutline,
  trashOutline,
} from 'ionicons/icons';
import { Book } from '../types';
import './BookCard.css';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (bookId: number) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onEdit, onDelete }) => {
  const progress = book.total_pages > 0 ? book.current_page / book.total_pages : 0;

  const getStatusColor = () => {
    switch (book.status) {
      case 'reading':
        return 'primary';
      case 'completed':
        return 'success';
      default:
        return 'medium';
    }
  };

  const getStatusLabel = () => {
    switch (book.status) {
      case 'reading':
        return 'Leyendo';
      case 'completed':
        return 'Leído';
      default:
        return 'Por leer';
    }
  };

  return (
    <IonItemSliding>
      <IonItem lines="none" className="book-item">
        <IonCard className="book-card">
          <IonCardContent>
            <div className="book-content">
              <div className="book-cover">
                {book.cover_url ? (
                  <img src={book.cover_url} alt={book.title} />
                ) : (
                  <div className="book-cover-placeholder">
                    <IonIcon icon={bookOutline} />
                  </div>
                )}
              </div>

              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">{book.author}</p>

                <div className="book-formats">
                  {book.has_physical && (
                    <IonChip className="format-chip">
                      <IonIcon icon={bookOutline} />
                      Físico
                    </IonChip>
                  )}
                  {book.has_digital && (
                    <IonChip className="format-chip">
                      <IonIcon icon={phonePortraitOutline} />
                      Digital
                    </IonChip>
                  )}
                </div>

                <div className="book-status">
                  <IonChip color={getStatusColor()} className="status-chip">
                    <IonIcon
                      icon={
                        book.status === 'completed'
                          ? checkmarkCircle
                          : book.status === 'reading'
                          ? bookmarkOutline
                          : ellipsisHorizontal
                      }
                    />
                    {getStatusLabel()}
                  </IonChip>
                </div>

                {book.status === 'reading' && book.total_pages > 0 && (
                  <div className="book-progress">
                    <div className="progress-info">
                      <span>Página {book.current_page} de {book.total_pages}</span>
                      <span>{Math.round(progress * 100)}%</span>
                    </div>
                    <IonProgressBar value={progress} />
                  </div>
                )}
              </div>
            </div>
          </IonCardContent>
        </IonCard>
      </IonItem>

      <IonItemOptions side="end">
        <IonItemOption color="primary" onClick={() => onEdit(book)}>
          <IonIcon slot="icon-only" icon={createOutline} />
        </IonItemOption>
        <IonItemOption color="danger" onClick={() => onDelete(book.id)}>
          <IonIcon slot="icon-only" icon={trashOutline} />
        </IonItemOption>
      </IonItemOptions>
    </IonItemSliding>
  );
};

export default BookCard;
