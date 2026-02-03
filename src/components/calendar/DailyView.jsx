import { getHoursOfDay, formatTime, startOfDay } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { FAMILY_MEMBERS } from '../../theme';
import './DailyView.css';

const START_HOUR = 5;
const END_HOUR = 23;
const HOUR_HEIGHT = 60; // px
const TOTAL_HOURS = END_HOUR - START_HOUR + 1;

export function DailyView({ date, visibleMembers }) {
  const dayStart = startOfDay(date);
  const dayEnd = new Date(dayStart);
  dayEnd.setHours(23, 59, 59, 999);

  const filterIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const dayEvents = getEventsInRange(dayStart, dayEnd, filterIds);
  const filteredMembers = FAMILY_MEMBERS.filter((member) => visibleMembers.has(member.id));
  const membersToRender = filteredMembers.length > 0 ? filteredMembers : FAMILY_MEMBERS;

  const hours = getHoursOfDay(START_HOUR, END_HOUR);
  const timelineHeight = hours.length * HOUR_HEIGHT;

  function getEventBounds(ev) {
    if (ev.allDay) return null;
    const start = new Date(ev.start);
    const end = new Date(ev.end);

    let startDecimal = start.getHours() + start.getMinutes() / 60;
    let endDecimal = end.getHours() + end.getMinutes() / 60;

    if (endDecimal <= START_HOUR || startDecimal >= END_HOUR + 1) return null;

    const clampedStart = Math.max(START_HOUR, Math.min(END_HOUR + 1, startDecimal));
    const clampedEnd = Math.max(clampedStart, Math.min(END_HOUR + 1, endDecimal));
    const top = ((clampedStart - START_HOUR) / TOTAL_HOURS) * 100;
    const height = Math.max(((clampedEnd - clampedStart) / TOTAL_HOURS) * 100, (1 / TOTAL_HOURS) * 12);

    return { top, height };
  }

  return (
    <div className="daily-view" id="panel-daily" role="tabpanel" aria-labelledby="tab-daily">
      <div className="daily-view__grid">
        <div className="daily-view__time-col">
          <div className="daily-view__member-header daily-view__member-header--time">
            <span>Time</span>
          </div>
          <div className="daily-view__time-rows">
            {hours.map((h) => (
              <div key={h} className="daily-view__time-row">
                {formatTime(new Date(dayStart.getFullYear(), dayStart.getMonth(), dayStart.getDate(), h))}
              </div>
            ))}
          </div>
        </div>
        {membersToRender.map((member) => {
          const memberEvents = dayEvents.filter((ev) => ev.memberId === member.id);
          const allDayEvents = memberEvents.filter((ev) => ev.allDay);
          const timedEvents = memberEvents.filter((ev) => !ev.allDay);

          return (
            <div key={member.id} className="daily-view__member">
              <div className="daily-view__member-header">
                <span className="daily-view__member-name" style={{ color: `var(${member.colorVar})` }}>
                  {member.name}
                </span>
                {allDayEvents.length > 0 && (
                  <div className="daily-view__all-day">
                    {allDayEvents.map((ev) => (
                      <span key={ev.id} className="daily-view__pill">
                        {ev.summary}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="daily-view__timeline-wrapper">
                <div
                  className="daily-view__timeline"
                  style={{ height: `${timelineHeight}px` }}
                >
                  {timedEvents.map((ev) => {
                    const bounds = getEventBounds(ev);
                    if (!bounds) return null;
                    const start = new Date(ev.start);
                    const end = new Date(ev.end);
                    return (
                      <div
                        key={ev.id}
                        className="daily-view__event"
                        style={{
                          '--event-color': `var(${member.colorVar})`,
                          '--event-bg': `var(${member.colorVar}-bg)`,
                          top: `${bounds.top}%`,
                          height: `${bounds.height}%`,
                        }}
                        title={`${member.name}: ${ev.summary} ${formatTime(start)} – ${formatTime(end)}`}
                      >
                        <span className="daily-view__event-title">{ev.summary}</span>
                        <span className="daily-view__event-time">
                          {formatTime(start)} – {formatTime(end)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
