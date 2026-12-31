import {
  IconBed,
  IconBuildingChurch,
  IconCar,
  IconChartBar,
  IconCpu,
  IconCreditCard,
  IconDental,
  IconDeviceGamepad2,
  IconDiamond,
  IconFolder,
  IconGasStation,
  IconHomeBolt,
  IconPuzzle,
  IconShoppingCart,
  IconWaveSine,
  IconWindow,
  type Icon,
} from '@tabler/icons-react'
import type { ProjectIconName } from '@/lib/project-icons'

const icons: Record<ProjectIconName, Icon> = {
  bed: IconBed,
  'building-church': IconBuildingChurch,
  car: IconCar,
  'chart-bar': IconChartBar,
  cpu: IconCpu,
  'credit-card': IconCreditCard,
  dental: IconDental,
  'device-gamepad-2': IconDeviceGamepad2,
  diamond: IconDiamond,
  folder: IconFolder,
  'gas-station': IconGasStation,
  'home-bolt': IconHomeBolt,
  puzzle: IconPuzzle,
  'shopping-cart': IconShoppingCart,
  'wave-sine': IconWaveSine,
  window: IconWindow,
}

/** Decorative: the project title next to it carries the meaning. */
export function ProjectIcon({ name, size = 18, className }: { name: ProjectIconName; size?: number; className?: string }) {
  const Glyph = icons[name]
  return <Glyph size={size} stroke={1.5} className={className} aria-hidden="true" focusable="false" />
}
