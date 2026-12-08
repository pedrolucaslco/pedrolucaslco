import type { CSSProperties } from 'react'

/** Entrance animation (see globals.css). Spread on a block; each step waits 100ms more. */
export const enter = (step: number) => ({ 'data-enter': '', style: { '--enter-step': step } as CSSProperties })
