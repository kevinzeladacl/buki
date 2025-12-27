import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  RefresherEventDetail,
} from '@ionic/react';
import { add, logOutOutline, libraryOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { bookService } from '../services/api';
import { Book, Stats } from '../types';
import BookCard from '../components/BookCard';
import StatsCard from '../components/StatsCard';
import BookModal from '../components/BookModal';
import './Home.css';

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const loadData = async () => {
    try {
      const [booksData, statsData] = await Promise.all([
        bookService.getBooks(filter === 'all' ? undefined : filter),
        bookService.getStats()
      ]);
      setBooks(booksData);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filter]);

  const handleRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
    await loadData();
    event.detail.complete();
  };

  const handleBookSaved = () => {
    setShowModal(false);
    setEditingBook(null);
    loadData();
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setShowModal(true);
  };

  const handleDeleteBook = async (bookId: number) => {
    try {
      await bookService.deleteBook(bookId);
      loadData();
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonIcon icon={libraryOutline} className="header-icon" />
          </IonButtons>
          <IonTitle>Buki</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={logout}>
              <IonIcon icon={logOutOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="home-content">
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <div className="home-header">
          <h2>Hola, {user?.username}</h2>
          <p>Tu biblioteca personal</p>
        </div>

        {stats && <StatsCard stats={stats} />}

        <div className="filter-section">
          <IonSegment
            value={filter}
            onIonChange={(e) => setFilter(e.detail.value as string)}
          >
            <IonSegmentButton value="all">
              <IonLabel>Todos</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="reading">
              <IonLabel>Leyendo</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="unread">
              <IonLabel>Por leer</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="completed">
              <IonLabel>Leídos</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </div>

        {loading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" />
          </div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <IonIcon icon={libraryOutline} />
            <h3>Sin libros aún</h3>
            <p>Agrega tu primer libro tocando el botón +</p>
          </div>
        ) : (
          <div className="books-list">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <BookModal
          isOpen={showModal}
          book={editingBook}
          onClose={() => {
            setShowModal(false);
            setEditingBook(null);
          }}
          onSave={handleBookSaved}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
