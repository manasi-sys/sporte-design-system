/**
 * Border radius scale. `sm` (8px) follows the 4px-step pattern for anything
 * between "none" and the input's 12px. `xs` is the checkbox radius; `md`/`lg`
 * are used by inputs and cards. "full" is 9999px so the pill shape holds at
 * any element height.
 */
export const radii = {
  none: "0px",
  xs: "4px", // checkbox
  sm: "8px", // see note above
  md: "12px", // input fields, KPI card icon chip
  lg: "16px", // cards
  full: "9999px", // buttons, badges, avatars (pill / circle)
} as const;

export type RadiiTokens = typeof radii;
