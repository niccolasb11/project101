import { getMonthGrid, startOfMonth, formatShortDate, isSameMonth, isSameDay, formatMonth } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { FAMILY_MEMBERS } from '../../theme';
import './MonthlyView.css';

function getMemberColorVar(memberId) {
  return FAMILY_MEMBERS.find((m) => m.id === memberId)?.colorVar ?? '--text-muted';
}

export function MonthlyView({ date, visibleMembers }) {
  const monthStart = startOfMonth(date);
  const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0, 23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEventsInRange(monthStart, monthEnd, memberIds).filter((e) =>
    visibleMembers.has(e.memberId)
  );
  const gridDays = getMonthGrid(date);
  const weekDayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  function getEventsForDay(day) {
    const start = new Date(day);
    start.setHours(0, 0, 0, 0);
    const end = new Date(day);
    end.setHours(23, 59, 59, 999);
    return events.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= start.getTime() && s <= end.getTime();
    });
  }

  return (
    <div className="monthly-view" id="panel-monthly" role="tabpanel" aria-labelledby="tab-monthly">
      <div className="monthly-view__weekdays">
        {weekDayLabels.map((label) => (
          <div key={label} className="monthly-view__weekday">
            {label}
          </div>
        ))}
      </div>
      <div className="monthly-view__grid">
        {gridDays.map((day) => {
          const dayEvents = getEventsForDay(day);
          const isCurrentMonth = isSameMonth(day, date);
          const isToday = isSameDay(day, new Date());
          return (
            <div
              key={day.toISOString()}
              className={`monthly-view__day ${!isCurrentMonth ? 'monthly-view__day--other' : ''} ${isToday ? 'monthly-view__day--today' : ''}`}
            >
              <span className="monthly-view__day-num">{day.getDate()}</span>
              <div className="monthly-view__events">
                {dayEvents.slice(0, 3).map((ev) => {
                  const colorVar = getMemberColorVar(ev.memberId);
                  const name = FAMILY_MEMBERS.find((m) => m.id === ev.memberId)?.name ?? ev.memberId;
                  return (
                    <div
                      key={ev.id}
                      className="monthly-view__event"
                      style={{
                        '--event-color': `var(${colorVar})`,
                        '--event-bg': `var(${colorVar}-bg)`,
                      }}
                      title={`${name}: ${ev.summary}`}
                    >
                      {ev.summary}
                    </div>
                  );
                })}
                {dayEvents.length > 3 && (
                  <span className="monthly-view__more">+{dayEvents.length - 3} more</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
