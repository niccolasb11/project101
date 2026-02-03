import { formatDay, formatMonth, formatYear } from '../utils/dateUtils';
import { VIEWS } from '../theme';
import './CalendarNav.css';

export function CalendarNav({ view, date, onPrev, onNext, onToday }) {
  const label =
    view === 'daily'
      ? formatDay(date)
      : view === 'weekly'
        ? `Week of ${formatDay(date)}`
        : view === 'monthly'
          ? formatMonth(date)
          : formatYear(date);

  return (
    <div className="calendar-nav">
      <div className="calendar-nav__group">
        <button type="button" className="calendar-nav__btn" onClick={onPrev} aria-label="Previous">
          ‹
        </button>
        <button type="button" className="calendar-nav__btn calendar-nav__btn--label" onClick={onToday} title="Go to today">
          {label}
        </button>
        <button type="button" className="calendar-nav__btn" onClick={onNext} aria-label="Next">
          ›
        </button>
      </div>
    </div>
  );
}
