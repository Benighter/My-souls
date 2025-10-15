import React from 'react';
import Card from '../Card/Card';
import './StatsCards.scss';

interface StatsCardsProps {
  totalSouls: number;
  monthSouls: number;
  monthName: string;
}

const StatsCards: React.FC<StatsCardsProps> = ({ totalSouls, monthSouls, monthName }) => {
  return (
    <div className="stats-cards">
      <Card className="stats-cards__card">
        <div className="stats-cards__icon stats-cards__icon--primary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M12 2C12 2 8 6 8 10C8 12.2091 9.79086 14 12 14C14.2091 14 16 12.2091 16 10C16 6 12 2 12 2Z" 
              fill="currentColor"
              opacity="0.9"
            />
            <circle cx="12" cy="10" r="2" fill="currentColor" />
            <path 
              d="M12 16C12 16 8 20 8 24H16C16 20 12 16 12 16Z" 
              fill="currentColor"
              opacity="0.7"
            />
          </svg>
        </div>
        <div className="stats-cards__content">
          <p className="stats-cards__label">Total Souls Won</p>
          <p className="stats-cards__value">{totalSouls}</p>
          <p className="stats-cards__subtitle">All time</p>
        </div>
      </Card>

      <Card className="stats-cards__card">
        <div className="stats-cards__icon stats-cards__icon--secondary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
            <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="2"/>
            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="stats-cards__content">
          <p className="stats-cards__label">Souls Won This Month</p>
          <p className="stats-cards__value">{monthSouls}</p>
          <p className="stats-cards__subtitle">{monthName}</p>
        </div>
      </Card>
    </div>
  );
};

export default StatsCards;

