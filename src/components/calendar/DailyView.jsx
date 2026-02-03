import { getHoursOfDay, formatTime, startOfDay, isSameDay } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { FAMILY_MEMBERS } from '../../theme';
import './DailyView.css';

function getMemberColorVar(memberId) {
  return FAMILY_MEMBERS.find((m) => m.id === memberId)?.colorVar ?? '--text-muted';
}

export function DailyView({ date, visibleMembers, events }) {
  const dayStart = startOfDay(date);
  const dayEnd = new Date(dayStart);
  dayEnd.setHours(23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const dayEvents = getEventsInRange(dayStart, dayEnd, memberIds).filter((e) =>
    visibleMembers.has(e.memberId)
  );
  const hours = getHoursOfDay(5, 23);

  function eventsForHour(hour) {
    const hStart = new Date(dayStart);
    hStart.setHours(hour, 0, 0, 0);
    const hEnd = new Date(dayStart);
    hEnd.setHours(hour + 1, 0, 0, -1);
    return dayEvents.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= hStart.getTime() && s <= hEnd.getTime();
    });
  }

  return (
    <div className="daily-view" id="panel-daily" role="tabpanel" aria-labelledby="tab-daily">
      <div className="daily-view__grid">
        <div className="daily-view__time-col">
          {hours.map((h) => (
            <div key={h} className="daily-view__hour">
              <span className="daily-view__time-label">{formatTime(new Date(dayStart.getFullYear(), dayStart.getMonth(), dayStart.getDate(), h))}</span>
            </div>
          ))}
        </div>
        <div className="daily-view__slots">
          {hours.map((h) => (
            <div key={h} className="daily-view__slot">
              {eventsForHour(h).map((ev) => {
                const start = new Date(ev.start);
                const end = new Date(ev.end);
                const top = start.getHours() + start.getMinutes() / 60 - h;
                const height = (end.getTime() - start.getTime()) / (60 * 60 * 1000);
                const colorVar = getMemberColorVar(ev.memberId);
                const name = FAMILY_MEMBERS.find((m) => m.id === ev.memberId)?.name ?? ev.memberId;
                return (
                  <div
                    key={ev.id}
                    className="daily-view__event"
                    style={{
                      '--event-color': `var(${colorVar})`,
                      '--event-bg': `var(${colorVar}-bg)`,
                      top: `${top * 100}%`,
                      height: `${Math.max(height * 100, 20)}%`,
                    }}
                    title={`${name}: ${ev.summary} ${formatTime(start)} – ${formatTime(end)}`}
                  >
                    <span className="daily-view__event-title">{ev.summary}</span>
                    {!ev.allDay && (
                      <span className="daily-view__event-time">
                        {formatTime(start)} – {formatTime(end)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
