# Project memory

## Product intent & audience

- Web app built with Vite + React; production-quality UI expected.
- Specific product purpose not yet stated by user.

## Brand personality & voice

- User communicates in Hinglish (Hindi + English in Latin script); assistant mirrors this tone.

## Visual design & UX direction

- Tailwind CSS for styling; Lucide React for icons; `@/` path alias for `src/` imports.
- Custom cursor effect (lime dot following mouse) previously existed and was removed per user request.
- Remaining interactions preserved: card hover zoom, link underline on hover, button transitions.
- Lime/green accent color was used for the cursor dot, suggesting a dark-theme palette with bright accent.
- Aims for non-cookie-cutter, visually polished design.

## Decisions, constraints & rationale

- Removed mouse-follow cursor effect (both JS and related CSS) while keeping all other hover effects intact.
- Rationale: user found the cursor effect unnecessary; rest of UI was satisfactory.
- Build passes without errors after removal.
- No extra UI/icon packages beyond what the template provides unless explicitly requested.

## Open questions & assumptions

- Actual product/domain and target audience still unspecified.
- Full color palette and typography system not yet confirmed beyond lime accent usage.
- Whether the dark theme is the intended global theme or section-specific remains unverified.