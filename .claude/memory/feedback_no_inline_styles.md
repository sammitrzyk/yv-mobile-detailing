---
name: No inline style props — use custom CSS
description: User strongly prefers custom CSS classes over inline style={{}} props in JSX
type: feedback
---

Never use `style={{ }}` props in JSX. All styling goes into CSS classes (in globals.css or a dedicated CSS file). Tailwind utility classes for spacing/layout are fine, but brand-specific values (colors, fonts, letter-spacing, line-height) must live in the stylesheet.

**Why:** User finds inline style props to be "AI slop" — the classic sign of machine-generated code that doesn't follow proper CSS architecture.

**How to apply:** For every component, write CSS classes in globals.css and reference them via `className`. Use CSS custom properties (already defined in :root) inside those classes. Even one-off conditional styles should use className toggling or CSS selectors rather than inline style objects.
