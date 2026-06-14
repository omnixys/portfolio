# Website Cinematic Follow-up

## Scope

This follow-up restores the decorative star field and brings the complete
Omnixys chapter system, personal portfolio and contact page into the cinematic
language established by the landing page and manifesto.

The work focuses on four outcomes:

1. Keep `StarsCanvas` visible without blocking scrolling or interaction.
2. Replace the remaining README-like Omnixys subpages with a coherent chapter
   system.
3. Replace the portfolio scroll hijack with immersive, normally scrolling case
   studies.
4. Preserve and improve `TypingWord` inside a more deliberate contact
   experience.

## Why StarsCanvas Had Been Removed

`StarsCanvas` previously rendered as a fixed visual layer with `z-index: 20`.
That placed it inside the same visual range as navigation and page content. Even
though pointer events were disabled on the outer MUI `Box`, the stacking model
was fragile and encouraged page-level z-index escalation. The prior cinematic
refactor removed the canvas while eliminating those conflicts, but that also
removed an intentional part of the visual identity.

The correct solution is not removal. It is an explicit background and content
layer contract.

## StarsCanvas Reintegration

`StarsCanvas` is now rendered once in the root layout instead of being repeated
inside route groups or providers.

The decorative layer now uses:

- `position: fixed`
- `inset: 0`
- `height: 100dvh`
- `z-index: 0`
- `pointer-events: none` on both the wrapper and canvas
- `overflow: hidden`
- no MUI wrapper or theme dependency

All application content is wrapped by `.site-content-layer` with
`position: relative` and `z-index: 1`. Navigation and interactive components
therefore remain above the canvas without arbitrary page-level z-index values.

The landing and about route backgrounds, plus the cinematic page surfaces, use
controlled transparency so the star field remains visible without reducing
text contrast.

The canvas has no document-flow dimensions, creates no layout shift and does
not set body or page overflow. Its ambient rotation stops when Reduced Motion is
enabled.

## Scroll And Click Blocking Prevention

The final layering model is:

1. Body background: near-black foundation.
2. `StarsCanvas`: fixed decorative background at `z-index: 0`.
3. `.site-content-layer`: all normal document content at `z-index: 1`.
4. Navigation, dialogs and route transitions: local higher layers where
   required.

The canvas cannot receive pointer input. The removed wheel-navigation hook and
chapter overlay no longer intercept or reinterpret normal page scrolling.

## Omnixys Subchapter Refactor

All Omnixys subchapters now use the shared `OmnixysChapter` cinematic structure:

- `/about/omnixys/vision`
- `/about/omnixys/architecture`
- `/about/omnixys/technology`
- `/about/omnixys/security`
- `/about/omnixys/compliance`
- `/about/omnixys/history`
- `/about/omnixys/team`
- `/about/omnixys/careers`

Each chapter contains:

- a route-specific manifesto hero
- a systems rail visual
- a clear premise instead of a technical introduction block
- operating principles presented as editorial rows instead of SaaS cards
- a layered architecture or relationship panel
- previous and next chapter navigation
- subtle scroll reveals with Reduced Motion support

The new content consistently frames:

- Omnixys as ecosystem umbrella and systems philosophy
- Nexys as the shared foundation layer
- FinanXys, JourneyXys and ConeXys as independent platform domains
- GraphQL-first contracts, microservices, events, security and observability
- open source engineering, governance and long-term platform evolution

The manifesto now includes a chapter directory so the deeper pages are
discoverable from `/about/omnixys`.

## Removed Omnixys Legacy Components

The following unreferenced components were removed because they contradicted
the new normal-scroll strategy:

- desktop chapter sidebar
- mobile chapter drawer
- full-screen chapter overlay
- wheel-based route navigation hook
- old chapter route array

This removes the previous scroll hijacking path rather than leaving a dormant
alternative implementation in the repository.

## Portfolio Refactor

`/about/me/portfolio` no longer uses a multi-viewport horizontal scroll
translation.

The new page provides:

- a personal engineering narrative in the hero
- a visual relationship between architecture, product and interface work
- vertical case studies for the existing project content
- clear distinction between the Omnixys foundation and applied domain systems
- an engineering-focus rail covering systems, platforms, interfaces and
  delivery
- normal document scrolling and responsive mobile layouts
- clear contact and background calls to action

The old `ProjectSlide` and `ProjectSlideCTA` implementations were removed after
their project content was preserved in the new case-study structure.

## Contact Refactor

`/about/me/contact` now presents contact as an engineering conversation rather
than a generic marketing form.

The page includes:

- direct email and GitHub contact channels
- a layered project-signal form
- responsive two-column and mobile layouts
- deep violet, soft gold and cyan accents within the shared near-black visual
  language
- Reduced Motion-aware entry transitions

### TypingWord

`TypingWord` remains part of the page and was not replaced.

Its words are now:

- systems
- platforms
- interfaces
- experiences
- architecture
- automation
- products

The component is integrated as a major headline element with the shared
violet, gold and cyan cinematic gradient. With Reduced Motion enabled it shows
the first word statically and removes the animated cursor.

## Route Transition Adjustment

The personal about route transition provider no longer forces a fixed
`100vh` page height or a generic blue-to-red background. Page content can grow
normally, the star field remains visible and all transition overlays use
`pointer-events: none`.

## Validation

- `pnpm typecheck`: passed.
- Targeted runtime validation: all landing, Omnixys chapter, portfolio and
  contact routes returned HTTP `200`.
- Development server output: no compile or hydration errors.
- `pnpm build`: attempted; the Turbopack build remained idle during the
  optimization step and was stopped.
- `pnpm run build --webpack`: passed; all 18 application routes generated.
- Targeted `pnpm biome check <changed files>`: passed.
- `git diff --check`: passed.

## Existing Repository Findings

The production configuration still contains `typescript.ignoreBuildErrors:
true`. Independent `pnpm typecheck` passes, so this follow-up does not rely on
that build setting.

Full-repository Biome reports 63 errors and 48 warnings in existing
configuration, legacy, personal-about and utility files. These findings are
unrelated to the targeted follow-up validation and were not changed as part of
this scope.
