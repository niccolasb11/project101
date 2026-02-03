import { startOfYear, addMonths, formatMonth, getMonthGrid, isSameMonth, isSameDay } from '../../utils/dateUtils';
import { getEventsInRange as getEvents } from '../../data/mockEvents';
import { FAMILY_MEMBERS } from '../../theme';
import './AnnualView.css';

function getMemberColorVar(memberId) {
  return FAMILY_MEMBERS.find((m) => m.id === memberId)?.colorVar ?? '--text-muted';
}

export function AnnualView({ date, visibleMembers }) {
  const year = date.getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => addMonths(startOfYear(date), i));
  const yearStart = startOfYear(date);
  const yearEnd = new Date(year, 11, 31, 23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEvents(yearStart, yearEnd, memberIds).filter((e) =>
    visibleMembers.has(e.memberId)
  );

  function getEventsForMonth(monthDate) {
    const start = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
    const end = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0, 23, 59, 59, 999);
    return events.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= start.getTime() && s <= end.getTime();
    });
  }

  const weekDayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="annual-view" id="panel-annual" role="tabpanel" aria-labelledby="tab-annual">
      <div className="annual-view__grid">
        {months.map((monthDate) => {
          const monthEvents = getEventsForMonth(monthDate);
          const gridDays = getMonthGrid(monthDate);
          return (
            <div key={monthDate.getMonth()} className="annual-view__month">
              <div className="annual-view__month-title">{formatMonth(monthDate)}</div>
              <div className="annual-view__weekdays">
                {weekDayLabels.map((l) => (
                  <span key={l} className="annual-view__weekday">{l}</span>
                ))}
              </div>
              <div className="annual-view__days">
                {gridDays.map((day) => {
                  const isCurrentMonth = isSameMonth(day, monthDate);
                  const isToday = isSameDay(day, new Date());
                  const dayEvs = monthEvents.filter((ev) => {
                    const d = new Date(ev.start);
                    return d.getDate() === day.getDate() && d.getMonth() === day.getMonth();
                  });
                  return (
                    <div
                      key={day.toISOString()}
                      className={`annual-view__day ${!isCurrentMonth ? 'annual-view__day--other' : ''} ${isToday ? 'annual-view__day--today' : ''}`}
                      title={dayEvs.map((e) => e.summary).join(', ') || undefined}
                    >
                      <span className="annual-view__day-num">{day.getDate()}</span>
                      {dayEvs.length > 0 && (
                        <span
                          className="annual-view__dot"
                          style={{
                            background: dayEvs.length === 1
                              ? `var(${getMemberColorVar(dayEvs[0].memberId)})`
                              : 'var(--text-muted)',
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
