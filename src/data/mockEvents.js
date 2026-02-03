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

/**
 * Event categories: sports, school, religious, farm
 */
export const MOCK_EVENTS = [
  // Parent 1 - Me
  { id: 'e1', memberId: 'parent1', summary: 'Work sync', category: null, start: addHoursTo(base, 9), end: addHoursTo(base, 10), allDay: false },
  { id: 'e2', memberId: 'parent1', summary: 'Lunch with team', category: null, start: addHoursTo(base, 12), end: addHoursTo(base, 13), allDay: false },
  { id: 'e3', memberId: 'parent1', summary: 'Dentist', category: null, start: addHoursTo(addDays(base, 2), 14), end: addHoursTo(addDays(base, 2), 15), allDay: false },
  { id: 'e4', memberId: 'parent1', summary: 'Off-site day', category: null, start: addDays(base, 5), end: addDays(base, 5), allDay: true },
  // Parent 2 - Wife
  { id: 'e5', memberId: 'parent2', summary: 'Yoga', category: 'sports', start: addHoursTo(base, 7), end: addHoursTo(base, 8), allDay: false },
  { id: 'e6', memberId: 'parent2', summary: 'School pickup', category: 'school', start: addHoursTo(base, 15), end: addHoursTo(base, 15 + 0.5), allDay: false },
  { id: 'e7', memberId: 'parent2', summary: 'Book club', category: null, start: addHoursTo(addDays(base, 3), 19), end: addHoursTo(addDays(base, 3), 21), allDay: false },
  { id: 'e8', memberId: 'parent2', summary: 'Sunday Mass', category: 'religious', start: addDays(base, 7), end: addDays(base, 7), allDay: true },
  // Kid 1
  { id: 'e9', memberId: 'kid1', summary: 'School', category: 'school', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e10', memberId: 'kid1', summary: 'Soccer', category: 'sports', start: addHoursTo(addDays(base, 1), 16), end: addHoursTo(addDays(base, 1), 17), allDay: false },
  { id: 'e11', memberId: 'kid1', summary: 'Birthday party', category: null, start: addDays(base, 6), end: addDays(base, 6), allDay: true },
  // Kid 2
  { id: 'e12', memberId: 'kid2', summary: 'School', category: 'school', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e13', memberId: 'kid2', summary: 'Piano recital', category: null, start: addHoursTo(addDays(base, 2), 16), end: addHoursTo(addDays(base, 2), 16 + 0.5), allDay: false },
  { id: 'e14', memberId: 'kid2', summary: 'Field trip', category: 'school', start: addDays(base, 4), end: addDays(base, 4), allDay: true },
  // Kid 3
  { id: 'e15', memberId: 'kid3', summary: 'School', category: 'school', start: addHoursTo(base, 8), end: addHoursTo(base, 15), allDay: false },
  { id: 'e16', memberId: 'kid3', summary: 'Baseball practice', category: 'sports', start: addHoursTo(addDays(base, 4), 15), end: addHoursTo(addDays(base, 4), 16), allDay: false },
  // Kid 4
  { id: 'e17', memberId: 'kid4', summary: 'Preschool', category: 'school', start: addHoursTo(base, 9), end: addHoursTo(base, 12), allDay: false },
  { id: 'e18', memberId: 'kid4', summary: 'Farm day', category: 'farm', start: addHoursTo(addDays(base, 2), 14), end: addHoursTo(addDays(base, 2), 16), allDay: false },
  { id: 'e19', memberId: 'parent1', summary: 'Church meeting', category: 'religious', start: addHoursTo(addDays(base, 3), 18), end: addHoursTo(addDays(base, 3), 19), allDay: false },
  { id: 'e20', memberId: 'parent2', summary: 'Farmers market', category: 'farm', start: addDays(base, 6), end: addDays(base, 6), allDay: true },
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
