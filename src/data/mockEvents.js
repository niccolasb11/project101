/**
 * Mock calendar events per family member.
 * Structure is compatible with what we'd get from Google Calendar / Apple Calendar APIs:
 * - id, summary (title), start, end, memberId, allDay, description (optional)
 */
import { addDays } from '../utils/dateUtils';

function addHoursTo(d, h) {
  const x = new Date(d);
  x.setHours(x.getHours() + h);
  return x;
}

const today = new Date();
const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());

export const MOCK_EVENTS = [
  // Parent 1 - Me
  { id: 'e1', memberId: 'parent1', summary: 'Work sync', start: addHoursTo(base, 9), end: addHoursTo(base, 10), allDay: false },
  { id: 'e2', memberId: 'parent1', summary: 'Lunch with team', start: addHoursTo(base, 12), end: addHoursTo(base, 13), allDay: false },
  { id: 'e3', memberId: 'parent1', summary: 'Dentist', start: addHoursTo(addDays(base, 2), 14), end: addHoursTo(addDays(base, 2), 15), allDay: false },
  { id: 'e4', memberId: 'parent1', summary: 'Off-site day', start: addDays(base, 5), end: addDays(base, 5), allDay: true },
  // Parent 2 - Wife
  { id: 'e5', memberId: 'parent2', summary: 'Yoga', start: addHoursTo(base, 7), end: addHoursTo(base, 8), allDay: false },
  { id: 'e6', memberId: 'parent2', summary: 'School pickup', start: addHoursTo(base, 15), end: addHoursTo(base, 15 + 0.5), allDay: false },
  { id: 'e7', memberId: 'parent2', summary: 'Book club', start: addHoursTo(addDays(base, 3), 19), end: addHoursTo(addDays(base, 3), 21), allDay: false },
  { id: 'e8', memberId: 'parent2', summary: 'Mom\'s birthday', start: addDays(base, 10), end: addDays(base, 10), allDay: true },
  // Kid 1
  { id: 'e9', memberId: 'kid1', summary: 'School', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e10', memberId: 'kid1', summary: 'Soccer', start: addHoursTo(addDays(base, 1), 16), end: addHoursTo(addDays(base, 1), 17), allDay: false },
  { id: 'e11', memberId: 'kid1', summary: 'Birthday party', start: addDays(base, 6), end: addDays(base, 6), allDay: true },
  // Kid 2
  { id: 'e12', memberId: 'kid2', summary: 'School', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e13', memberId: 'kid2', summary: 'Piano', start: addHoursTo(addDays(base, 2), 16), end: addHoursTo(addDays(base, 2), 16 + 0.5), allDay: false },
  { id: 'e14', memberId: 'kid2', summary: 'Field trip', start: addDays(base, 4), end: addDays(base, 4), allDay: true },
  // Kid 3
  { id: 'e15', memberId: 'kid3', summary: 'School', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e16', memberId: 'kid3', summary: 'Art class', start: addHoursTo(addDays(base, 4), 15), end: addHoursTo(addDays(base, 4), 16), allDay: false },
  // Kid 4
  { id: 'e17', memberId: 'kid4', summary: 'Preschool', start: addHoursTo(base, 9), end: addHoursTo(base, 12), allDay: false },
  { id: 'e18', memberId: 'kid4', summary: 'Playdate', start: addHoursTo(addDays(base, 2), 14), end: addHoursTo(addDays(base, 2), 16), allDay: false },
];

export function getEventsInRange(start, end, memberIds = null) {
  const s = start.getTime();
  const e = end.getTime();
  return MOCK_EVENTS.filter((ev) => {
    const evStart = new Date(ev.start).getTime();
    const evEnd = new Date(ev.end).getTime();
    if (memberIds && !memberIds.includes(ev.memberId)) return false;
    return evEnd >= s && evStart <= e;
  });
}
