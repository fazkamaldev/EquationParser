# Equation Parser

## Run the app

```bash
npm install
npm run dev
```

## Run tests

```bash
npm test
```

Runs [Vitest](https://vitest.dev/) against specs under `src/` (e.g. `src/lib/parserFn.spec.ts`).

## Stack

- **Vite** — dev server and build tool
- **React 19** + **TypeScript**
- **Nearley** + **moo** — parser and lexer
- **Bootstrap 5** — UI components and layout
- **ESLint** + **Prettier** — linting and formatting
- **Vitest** — unit tests

## Scripts

| Command              | Description                     |
| -------------------- | ------------------------------- |
| `npm run dev`        | Start development server        |
| `npm run build`      | Type-check and production build |
| `npm run preview`    | Preview production build        |
| `npm run lint`       | Run ESLint                      |
| `npm run lint:fix`   | Run ESLint with auto-fix        |
| `npm run format`     | Format code with Prettier       |
| `npm test`           | Run Vitest specs (once)         |
| `npm run test:watch` | Run Vitest in watch mode        |

## Project structure

```
src/
├── components/        # Header, Footer
├── features/
│   └── equation/      # Equation input UI (EquationCard)
├── lib/               # Lexer, grammar, parser, AST evaluation
│   ├── lexer.js
│   ├── grammar.js
│   ├── parserFn.tsx
│   └── parserFn.spec.ts
├── App.tsx
└── main.tsx
```
