# Equation Parser

Skeleton app built with Vite, React, TypeScript, Redux Toolkit, Bootstrap, ESLint, and Prettier.

## Stack

- **Vite** — dev server and build tool
- **React 19** + **TypeScript**
- **Redux Toolkit** + **react-redux** — state management
- **Bootstrap 5** — UI components and layout
- **ESLint** + **Prettier** — linting and formatting
- **Jasmine** — unit tests (`spec/`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Start development server       |
| `npm run build`    | Type-check and production build |
| `npm run preview`  | Preview production build       |
| `npm run lint`     | Run ESLint                     |
| `npm run lint:fix` | Run ESLint with auto-fix       |
| `npm run format`   | Format code with Prettier      |
| `npm test`         | Run Jasmine specs              |

## Project structure

```
src/
├── features/          # Feature modules (slices + components)
│   └── counter/       # Example Redux feature
├── store/             # Redux store and typed hooks
├── App.tsx
├── main.tsx
└── index.css
```

## Next steps

Replace the example counter feature with your equation parser logic under `src/features/`.
