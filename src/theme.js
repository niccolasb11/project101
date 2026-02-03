/**
 * Family member IDs and display config.
 * Colors are defined in CSS variables (see index.css) for easy theming.
 */
export const FAMILY_MEMBERS = [
  { id: 'parent1', name: 'Me', colorVar: '--member-parent1', role: 'parent' },
  { id: 'parent2', name: 'Wife', colorVar: '--member-parent2', role: 'parent' },
  { id: 'kid1', name: 'Kid 1', colorVar: '--member-kid1', role: 'child' },
  { id: 'kid2', name: 'Kid 2', colorVar: '--member-kid2', role: 'child' },
  { id: 'kid3', name: 'Kid 3', colorVar: '--member-kid3', role: 'child' },
  { id: 'kid4', name: 'Kid 4', colorVar: '--member-kid4', role: 'child' },
];

export const VIEWS = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
];
