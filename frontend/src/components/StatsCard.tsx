import React from 'react';
import { IonIcon } from '@ionic/react';
import {
  libraryOutline,
  bookOutline,
  checkmarkCircleOutline,
  timeOutline,
  phonePortraitOutline,
} from 'ionicons/icons';
import { Stats } from '../types';
import './StatsCard.css';

interface StatsCardProps {
  stats: Stats;
}

const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  return (
    <div className="stats-container">
      <div className="stats-card">
        <div className="stat-item">
          <div className="stat-icon total">
            <IonIcon icon={libraryOutline} />
          </div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total</div>
        </div>

        <div className="stat-item">
          <div className="stat-icon reading">
            <IonIcon icon={bookOutline} />
          </div>
          <div className="stat-value">{stats.reading}</div>
          <div className="stat-label">Leyendo</div>
        </div>

        <div className="stat-item">
          <div className="stat-icon completed">
            <IonIcon icon={checkmarkCircleOutline} />
          </div>
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Leídos</div>
        </div>

        <div className="stat-item">
          <div className="stat-icon unread">
            <IonIcon icon={timeOutline} />
          </div>
          <div className="stat-value">{stats.unread}</div>
          <div className="stat-label">Por leer</div>
        </div>
      </div>

      <div className="format-stats">
        <div className="format-item">
          <IonIcon icon={bookOutline} />
          <span>{stats.physical} físicos</span>
        </div>
        <div className="format-item">
          <IonIcon icon={phonePortraitOutline} />
          <span>{stats.digital} digitales</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
