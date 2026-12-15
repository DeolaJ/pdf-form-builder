# PDF Form Builder

A drag-and-drop editor for building printable PDF forms in the browser. Add fields, arrange them on the page, customise the design, and download the result as a PDF. No account or server needed: your work is saved in the browser's local storage.

![PDF Form Builder screenshot](docs/screenshot.png)

## Features

- **19 field types:** short and long text, labeled text, email, number, date & time, phone number, table, signature, single and multiple choice, image choice, scale rating, smiley rating, Likert table, header, image, description and grouped rows (up to 3 fields side by side)
- **Drag and drop** to add and reorder fields, or use the quick-add bar under the page
- **Design controls:** themes, form width, side or stacked labels, colours, borders, padding, Google Fonts and a custom logo in the header or footer
- **Undo / redo** for page and design changes
- **Live preview** and one-click **PDF download**, rendered on the client with [react-pdf](https://react-pdf.org)
- **Autosave** to local storage

## Tech stack

| Area | Library |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19 |
| State | Redux 5 with redux-thunk, reselect and immer |
| Styling | Emotion (`@emotion/react`, `@emotion/styled`) |
| PDF output | `@react-pdf/renderer` 4 |
| Drag and drop | `@hello-pangea/dnd` |
| UI bits | react-icons, react-colorful, react-toastify |

## Getting started

You need Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

```bash
npm start
```

### Environment variables

All are optional. Copy them into a `.env.local` file.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GOOGLE_FONTS_API_KEY` | Google Fonts Developer API key for the font picker. Without it, the builder uses the fonts that come with the themes. Restrict the key to your domain, because it is visible in the browser. |
| `NEXT_PUBLIC_REDUX_LOGGER` | Set to `true` to log every Redux action to the browser console. |

## Project structure

```
app/                  Next.js App Router entry (layout, page, global CSS)
public/               Static assets (favicon, placeholder image)
src/
  actions/            Redux action creators and action types
  reducers/           Redux reducers (element and design state are undoable)
  selectors/          Memoised selectors
  components/
    client-root.jsx   Creates the store and mounts the app (client only)
    app.jsx           App shell: header, builder, notifications
    fields/           Each field type, rendered for the page and for the PDF
    field-options/    Settings panels for each field type
    layout/           Header, sidebars, page and PDF renderer
    partials/         Shared UI pieces
  lib/                Field definitions, PDF style constants, helpers
  themes/             Built-in design themes
  store.js            Redux store setup and local storage persistence
docs/
  architecture.md     State shape and how the main pieces fit together
```

See [docs/architecture.md](docs/architecture.md) for more on how the state is organised, and [ROADMAP.md](ROADMAP.md) for planned work.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Make a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint (Next.js core web vitals rules) |

## License

[MIT](LICENSE) © 2026 Adeola Adeyemo
