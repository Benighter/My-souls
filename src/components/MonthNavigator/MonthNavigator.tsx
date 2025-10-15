import React from 'react';
import './MonthNavigator.scss';

interface MonthNavigatorProps {
  currentMonth: Date;
  onMonthChange: (newMonth: Date) => void;
}

const MonthNavigator: React.FC<MonthNavigatorProps> = ({ currentMonth, onMonthChange }) => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePreviousMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  const handleToday = () => {
    onMonthChange(new Date());
  };

  const monthName = monthNames[currentMonth.getMonth()];
  const year = currentMonth.getFullYear();

  return (
    <div className="month-navigator">
      <button 
        className="month-navigator__button"
        onClick={handlePreviousMonth}
        aria-label="Previous month"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path 
            d="M12.5 15L7.5 10L12.5 5" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="month-navigator__display">
        <h2 className="month-navigator__month">{monthName} {year}</h2>
        <button 
          className="month-navigator__today"
          onClick={handleToday}
        >
          Today
        </button>
      </div>

      <button 
        className="month-navigator__button"
        onClick={handleNextMonth}
        aria-label="Next month"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path 
            d="M7.5 5L12.5 10L7.5 15" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default MonthNavigator;

