import { cubicOut } from 'svelte/easing'

export const collapsed = $state({})

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function grow() {
  return {
    duration: reducedMotion() ? 0 : 450,
    easing: cubicOut,
    css: (t) => `clip-path: inset(0 0 ${(1 - t) * 100}% 0)`,
  }
}
