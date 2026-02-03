import { extendTheme } from '@chakra-ui/react';

const MEMBER_PALETTE = {
  parent1: { color: 'members.parent1', bg: 'members.parent1Bg' },
  parent2: { color: 'members.parent2', bg: 'members.parent2Bg' },
  kid1: { color: 'members.kid1', bg: 'members.kid1Bg' },
  kid2: { color: 'members.kid2', bg: 'members.kid2Bg' },
  kid3: { color: 'members.kid3', bg: 'members.kid3Bg' },
  kid4: { color: 'members.kid4', bg: 'members.kid4Bg' },
};

/**
 * Family member IDs and display config.
 * `color` / `bg` map to Chakra theme tokens defined below.
 */
export const FAMILY_MEMBERS = [
  { id: 'parent1', name: 'Me', role: 'parent', ...MEMBER_PALETTE.parent1 },
  { id: 'parent2', name: 'Wife', role: 'parent', ...MEMBER_PALETTE.parent2 },
  { id: 'kid1', name: 'Gabbie', role: 'child', ...MEMBER_PALETTE.kid1 },
  { id: 'kid2', name: 'Cruz', role: 'child', ...MEMBER_PALETTE.kid2 },
  { id: 'kid3', name: 'Benson', role: 'child', ...MEMBER_PALETTE.kid3 },
  { id: 'kid4', name: 'Callan', role: 'child', ...MEMBER_PALETTE.kid4 },
];

export const VIEWS = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
];

export const chakraTheme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  fonts: {
    heading: "'DM Sans', system-ui, -apple-system, sans-serif",
    body: "'DM Sans', system-ui, -apple-system, sans-serif",
  },
  semanticTokens: {
    colors: {
      'background.base': { default: '#faf9f7', _dark: '#1a1a1d' },
      'surface.base': { default: '#ffffff', _dark: '#242428' },
      'border.subtle': { default: '#e7e5e4', _dark: '#3d3d42' },
      'text.primary': { default: '#1c1917', _dark: '#f5f5f5' },
      'text.muted': { default: '#78716c', _dark: '#a0a0a5' },
    },
  },
  colors: {
    members: {
      parent1: '#1e40af',
      parent1Bg: 'rgba(30, 64, 175, 0.15)',
      parent2: '#be185d',
      parent2Bg: 'rgba(190, 24, 93, 0.15)',
      kid1: '#047857',
      kid1Bg: 'rgba(4, 120, 87, 0.15)',
      kid2: '#b45309',
      kid2Bg: 'rgba(180, 83, 9, 0.15)',
      kid3: '#6d28d9',
      kid3Bg: 'rgba(109, 40, 217, 0.15)',
      kid4: '#0d9488',
      kid4Bg: 'rgba(13, 148, 136, 0.15)',
    },
  },
  radii: {
    md: '10px',
  },
  shadows: {
    soft: '0 1px 3px rgba(0, 0, 0, 0.06)',
  },
  styles: {
    global: {
      'html, body': {
        minHeight: '100%',
        backgroundColor: 'background.base',
        color: 'text.primary',
      },
      body: {
        lineHeight: '1.5',
      },
    },
  },
});
