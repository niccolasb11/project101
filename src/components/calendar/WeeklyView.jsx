import React from 'react';
import { getWeekDays, startOfWeek, formatDay, getHoursOfDay, formatTime } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { FAMILY_MEMBERS } from '../../theme';
import './WeeklyView.css';

function getMemberColorVar(memberId) {
  return FAMILY_MEMBERS.find((m) => m.id === memberId)?.colorVar ?? '--text-muted';
}

export function WeeklyView({ date, visibleMembers }) {
  const weekStart = startOfWeek(date);
  const days = getWeekDays(weekStart);
  const weekEnd = new Date(days[6]);
  weekEnd.setHours(23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEventsInRange(weekStart, weekEnd, memberIds).filter((e) =>
    visibleMembers.has(e.memberId)
  );
  const hours = getHoursOfDay(5, 23);

  function getEventsForDayAndHour(day, hour) {
    const hStart = new Date(day);
    hStart.setHours(hour, 0, 0, 0);
    const hEnd = new Date(day);
    hEnd.setHours(hour + 1, 0, 0, -1);
    return events.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= hStart.getTime() && s <= hEnd.getTime();
    });
  }

  return (
    <div className="weekly-view" id="panel-weekly" role="tabpanel" aria-labelledby="tab-weekly">
      <div className="weekly-view__grid">
        <div className="weekly-view__corner" />
        {days.map((d) => (
          <div key={d.toISOString()} className="weekly-view__day-header">
            <span className="weekly-view__day-name">{formatDay(d)}</span>
          </div>
        ))}
        {hours.map((hour) => (
          <React.Fragment key={hour}>
            <div className="weekly-view__hour-label">
              {formatTime(new Date(2000, 0, 1, hour))}
            </div>
            {days.map((day) => (
              <div key={`${day.toISOString()}-${hour}`} className="weekly-view__cell">
                {getEventsForDayAndHour(day, hour).map((ev) => {
                  const colorVar = getMemberColorVar(ev.memberId);
                  const name = FAMILY_MEMBERS.find((m) => m.id === ev.memberId)?.name ?? ev.memberId;
                  return (
                    <div
                      key={ev.id}
                      className="weekly-view__event"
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
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
