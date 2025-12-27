import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonText,
  IonSpinner,
  IonIcon,
} from '@ionic/react';
import { bookOutline, mailOutline, lockClosedOutline, personOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';
import './Auth.css';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const history = useHistory();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      await register(email, username, password);
      history.push('/home');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="auth-content">
        <div className="auth-container">
          <div className="auth-header">
            <div className="auth-logo">
              <IonIcon icon={bookOutline} />
            </div>
            <h1>Crear Cuenta</h1>
            <p>Únete a Buki</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <IonIcon icon={personOutline} className="input-icon" />
              <IonInput
                type="text"
                placeholder="Nombre de usuario"
                value={username}
                onIonInput={(e) => setUsername(e.detail.value || '')}
                required
              />
            </div>

            <div className="input-group">
              <IonIcon icon={mailOutline} className="input-icon" />
              <IonInput
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onIonInput={(e) => setEmail(e.detail.value || '')}
                required
              />
            </div>

            <div className="input-group">
              <IonIcon icon={lockClosedOutline} className="input-icon" />
              <IonInput
                type="password"
                placeholder="Contraseña"
                value={password}
                onIonInput={(e) => setPassword(e.detail.value || '')}
                required
              />
            </div>

            <div className="input-group">
              <IonIcon icon={lockClosedOutline} className="input-icon" />
              <IonInput
                type="password"
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                onIonInput={(e) => setConfirmPassword(e.detail.value || '')}
                required
              />
            </div>

            {error && (
              <IonText color="danger" className="error-text">
                <p>{error}</p>
              </IonText>
            )}

            <IonButton
              expand="block"
              type="submit"
              disabled={loading}
              className="auth-button"
            >
              {loading ? <IonSpinner name="crescent" /> : 'Registrarse'}
            </IonButton>
          </form>

          <div className="auth-footer">
            <p>
              ¿Ya tienes cuenta?{' '}
              <span onClick={() => history.push('/login')}>Inicia sesión</span>
            </p>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
