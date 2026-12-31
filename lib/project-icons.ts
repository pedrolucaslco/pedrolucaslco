// Icons a project may use in meta.yml (`icon:`). Names follow https://tabler.io/icons.
// To add one: list it here and map it in components/project-icon.tsx (TypeScript enforces both).
export const PROJECT_ICONS = [
  'bed',
  'building-church',
  'car',
  'chart-bar',
  'cpu',
  'credit-card',
  'dental',
  'device-gamepad-2',
  'diamond',
  'folder',
  'gas-station',
  'home-bolt',
  'puzzle',
  'shopping-cart',
  'wave-sine',
  'window',
] as const

export type ProjectIconName = (typeof PROJECT_ICONS)[number]
