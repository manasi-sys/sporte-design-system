/**
 * Breakpoints. The admin dashboard was designed for desktop (1440px), so this
 * is Tailwind's own default breakpoint scale, used as-is.
 */
export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

export type BreakpointTokens = typeof breakpoints;
