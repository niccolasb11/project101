/**
 * Event category → emoji mapping.
 * Used to display emoji prefixes on calendar events.
 */
export const EVENT_CATEGORIES = {
  sports: '⚽',
  school: '📚',
  religious: '⛪',
  farm: '🌾',
};

export function getEventEmoji(event) {
  return EVENT_CATEGORIES[event.category] ?? '📌';
}
