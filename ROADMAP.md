# Roadmap

Where PDF Form Builder stands today and what comes next. Items are grouped by priority; within each group they are roughly in the order they should be tackled.

## Where things stand (v0.2.0)

- Moved to **Next.js 16** (App Router, Turbopack) and **React 19**, with every dependency on its current major version.
- Swapped libraries that are no longer maintained: `react-beautiful-dnd` for `@hello-pangea/dnd`, `react-color` for `react-colorful`, `react-detect-offline` for a small `useOnlineStatus` hook, and `@loadable/component` for a `React.lazy` helper.
- Removed function-component `defaultProps` (React 19 dropped support) in favour of default parameter values.
- The builder runs fully on the client. It has been checked end to end: every field type can be added, design changes apply, and a multi-page PDF downloads with no console errors.
- All third-party branding, fonts and images have been removed. The PDF icons (smileys, stars) are now drawn as vector shapes in code.

## Now: stabilise

1. **Fix the 60 React 19 lint errors** that `npm run lint` reports (`react-hooks/refs`, `set-state-in-effect`, `rules-of-hooks`, `purity`). They point at hooks called conditionally, refs read during render and state set inside effects, which can cause bugs under concurrent rendering. Then work through the 205 warnings.
2. **Fix scale rating in the PDF.** Its circles render as open arcs under react-pdf 4. Draw them with `Svg`/`Circle`, as the smiley and star icons now are.
3. **Add tests.**
   - Unit tests (Vitest) for reducers, the undo/redo wrapper, selectors and `localStorage` persistence.
   - A Playwright test that adds each field type, changes the design and checks that a PDF is produced.
4. **Set up CI** (GitHub Actions): install, lint, build and run the tests on every push and pull request.
5. **Make old saved state safe to load.** Version the local storage key and add a migration step, so old or broken saved state can't crash the builder (for example, the removed proxy fields in `header`).

## Next: quality and developer experience

1. **Migrate to TypeScript** step by step, starting with `src/lib`, reducers and prop types. That makes the `prop-types` package unnecessary.
2. **Move to Redux Toolkit** (`configureStore`, `createSlice`) to replace hand-written action types and the `legacy_createStore` call, and remove the old `connect-*` wrapper components in favour of hooks.
3. **Tidy styling.** Pull colours, spacing and type sizes into an Emotion theme, and remove the unused `.pdf-builder__*` classes in `app/globals.css`.
4. **Accessibility pass:** keyboard drag and drop, focus handling in modals and sidebars, labels on icon-only buttons, and colour contrast.
5. **Responsive layout.** The download button is hidden on mobile today; offer a mobile-friendly way to preview and download.
6. **Bundle size.** Load `@react-pdf/renderer` only when a preview or download is requested, and lazy-load field option panels.

## Later: features

1. **Fillable PDFs.** Output real AcroForm fields (text inputs, checkboxes, radio groups, signature) so the PDF can be filled in on screen, not just printed.
2. **Templates:** a starter gallery (registration, feedback, consent, order form), plus saving your own.
3. **Import and export** the form definition as JSON, so forms can be backed up, shared and version-controlled.
4. **Multiple forms.** Keep a list of saved forms instead of one form in local storage.
5. **Page controls:** paper size (A4, Letter), orientation, margins, manual page breaks and page numbers.
6. **More fields:** dropdown, hidden or computed values, rich-text description and a QR code.
7. **Bundled font choices** that work without a Google Fonts API key, for example by self-hosting a curated set.
8. **Translations** of the builder interface, and right-to-left support in the generated PDF.

## Ideas to explore

- An optional backend (for example Supabase or Postgres) for accounts, cloud saves and share links.
- Collecting responses: publish the form as a web page and export submissions to CSV, while keeping the PDF as the printable version.
- Real-time collaborative editing.
