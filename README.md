# MedGate (React)

React port of the Angular app in the parent folder, with the same look and behaviour.

```
npm install
npm start        # dev server; uses a mock contact API unless VITE_API_URL is set in .env.local
npm test
npm run lint
npm run build    # output in dist/
```

## Styles

Files named `*.scoped.scss` are the Angular component styles, unchanged.
`scripts/vite-scoped-styles.ts` scopes them the way Angular did. Two rules follow:

- A TSX file that imports one gets the scope attribute on its DOM elements, `Link` and `NavLink`.
  A new wrapper component that renders a DOM element needs adding to that list.
- An element using `scrollAnimate` must keep a constant `className`.

## Parity check

Build both apps, then:

```
npm run compare -- ../dist/med-gate/browser dist <output-folder>
```

It needs Microsoft Edge, or set `BROWSER_CHANNEL=chrome`.
