import React, { useState, useEffect } from 'react';
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonInput,
  IonTextarea,
  IonToggle,
  IonLabel,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonSpinner,
} from '@ionic/react';
import { Book, BookCreate } from '../types';
import { bookService } from '../services/api';
import './BookModal.css';

interface BookModalProps {
  isOpen: boolean;
  book: Book | null;
  onClose: () => void;
  onSave: () => void;
}

const BookModal: React.FC<BookModalProps> = ({ isOpen, book, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [hasPhysical, setHasPhysical] = useState(false);
  const [hasDigital, setHasDigital] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [notes, setNotes] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [status, setStatus] = useState<'unread' | 'reading' | 'completed'>('unread');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author);
      setHasPhysical(book.has_physical);
      setHasDigital(book.has_digital);
      setCurrentPage(book.current_page);
      setTotalPages(book.total_pages);
      setNotes(book.notes || '');
      setCoverUrl(book.cover_url || '');
      setStatus(book.status);
    } else {
      resetForm();
    }
  }, [book, isOpen]);

  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setHasPhysical(false);
    setHasDigital(false);
    setCurrentPage(0);
    setTotalPages(0);
    setNotes('');
    setCoverUrl('');
    setStatus('unread');
    setError('');
  };

  const handleSubmit = async () => {
    if (!title.trim() || !author.trim()) {
      setError('El título y autor son requeridos');
      return;
    }

    setLoading(true);
    setError('');

    const bookData: BookCreate = {
      title: title.trim(),
      author: author.trim(),
      has_physical: hasPhysical,
      has_digital: hasDigital,
      current_page: currentPage,
      total_pages: totalPages,
      notes: notes.trim() || undefined,
      cover_url: coverUrl.trim() || undefined,
      status,
    };

    try {
      if (book) {
        await bookService.updateBook(book.id, bookData);
      } else {
        await bookService.createBook(bookData);
      }
      resetForm();
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al guardar el libro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={onClose}>Cancelar</IonButton>
          </IonButtons>
          <IonTitle>{book ? 'Editar Libro' : 'Nuevo Libro'}</IonTitle>
          <IonButtons slot="end">
            <IonButton strong onClick={handleSubmit} disabled={loading}>
              {loading ? <IonSpinner name="crescent" /> : 'Guardar'}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="modal-content">
        <div className="form-container">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <IonLabel>Título *</IonLabel>
            <IonInput
              value={title}
              onIonInput={(e) => setTitle(e.detail.value || '')}
              placeholder="Nombre del libro"
            />
          </div>

          <div className="form-group">
            <IonLabel>Autor *</IonLabel>
            <IonInput
              value={author}
              onIonInput={(e) => setAuthor(e.detail.value || '')}
              placeholder="Nombre del autor"
            />
          </div>

          <div className="form-group">
            <IonLabel>URL de portada</IonLabel>
            <IonInput
              value={coverUrl}
              onIonInput={(e) => setCoverUrl(e.detail.value || '')}
              placeholder="https://..."
            />
          </div>

          <div className="form-group">
            <IonLabel>Estado</IonLabel>
            <IonSelect
              value={status}
              onIonChange={(e) => setStatus(e.detail.value)}
              interface="popover"
            >
              <IonSelectOption value="unread">Por leer</IonSelectOption>
              <IonSelectOption value="reading">Leyendo</IonSelectOption>
              <IonSelectOption value="completed">Leído</IonSelectOption>
            </IonSelect>
          </div>

          <div className="form-row">
            <div className="form-group half">
              <IonLabel>Página actual</IonLabel>
              <IonInput
                type="number"
                value={currentPage}
                onIonInput={(e) => setCurrentPage(parseInt(e.detail.value || '0', 10))}
              />
            </div>
            <div className="form-group half">
              <IonLabel>Total páginas</IonLabel>
              <IonInput
                type="number"
                value={totalPages}
                onIonInput={(e) => setTotalPages(parseInt(e.detail.value || '0', 10))}
              />
            </div>
          </div>

          <div className="toggle-group">
            <IonItem lines="none">
              <IonLabel>Tengo copia física</IonLabel>
              <IonToggle
                checked={hasPhysical}
                onIonChange={(e) => setHasPhysical(e.detail.checked)}
              />
            </IonItem>
            <IonItem lines="none">
              <IonLabel>Tengo copia digital</IonLabel>
              <IonToggle
                checked={hasDigital}
                onIonChange={(e) => setHasDigital(e.detail.checked)}
              />
            </IonItem>
          </div>

          <div className="form-group">
            <IonLabel>Notas</IonLabel>
            <IonTextarea
              value={notes}
              onIonInput={(e) => setNotes(e.detail.value || '')}
              placeholder="Tus notas sobre el libro..."
              rows={4}
            />
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default BookModal;
