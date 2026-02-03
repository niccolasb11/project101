/**
 * Date helpers for calendar views.
 * All dates are treated in local time.
 */

export function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function endOfDay(d) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}

export function startOfWeek(d) {
  const x = new Date(d);
  const day = x.getDay();
  const diff = x.getDate() - day + (day === 0 ? -6 : 1);
  x.setDate(diff);
  return startOfDay(x);
}

export function endOfWeek(d) {
  const x = new Date(startOfWeek(d));
  x.setDate(x.getDate() + 6);
  return endOfDay(x);
}

export function startOfMonth(d) {
  const x = new Date(d);
  x.setDate(1);
  return startOfDay(x);
}

export function endOfMonth(d) {
  const x = new Date(d);
  x.setMonth(x.getMonth() + 1, 0);
  return endOfDay(x);
}

export function startOfYear(d) {
  const x = new Date(d);
  x.setMonth(0, 1);
  return startOfDay(x);
}

export function endOfYear(d) {
  const x = new Date(d);
  x.setMonth(11, 31);
  return endOfDay(x);
}

export function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function addWeeks(d, n) {
  return addDays(d, n * 7);
}

export function addMonths(d, n) {
  const x = new Date(d);
  x.setMonth(x.getMonth() + n);
  return x;
}

export function addYears(d, n) {
  const x = new Date(d);
  x.setFullYear(x.getFullYear() + n);
  return x;
}

export function formatDay(d) {
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatMonth(d) {
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export function formatYear(d) {
  return d.getFullYear().toString();
}

export function formatTime(d) {
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

export function formatShortDate(d) {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function isSameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function daysInMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
}

export function getMonthGrid(monthDate) {
  const start = startOfMonth(monthDate);
  const end = endOfMonth(monthDate);
  const startWeek = startOfWeek(start);
  const endWeek = endOfWeek(end);
  const days = [];
  let cur = new Date(startWeek);
  while (cur <= endWeek) {
    days.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

export function getWeekDays(weekStart) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    days.push(addDays(weekStart, i));
  }
  return days;
}

export function getHoursOfDay(startHour = 0, endHour = 23) {
  const start = Math.max(0, Math.min(23, startHour));
  const end = Math.max(start, Math.min(23, endHour));
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => start + i);
}
