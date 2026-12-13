# React + TypeScript + Vite

The landing page and `/events` are public. `/events` displays published events
from the backend with pagination, and `/events/:eventId` displays event details.
`/events/create` is a placeholder that
requires a Keycloak sign-in; event creation is not implemented yet.

Routes are defined in `src/router.tsx` using React Router's data router.
`App` provides the shared layout and renders the matched page through an
`Outlet`. The events route uses a loader; actions can be added when needed.

`src/api/publishedEvents.ts` fetches Spring Boot's paginated response from
`/api/v1/published-events`. Vite proxies `/api` to `http://localhost:8080` in
development. Production hosting must route `/api` requests to the backend.

React components can read authentication state using `useAuthContext()` from
`src/auth/AuthContext.tsx`. The user contains the ID, username, first and last
names, email and realm roles from Keycloak tokens when signed in. Identity
fields may be absent if Keycloak does not include those claims.

Signed-in users can choose among the dashboards available for their realm
roles: `ROLE_ORGANIZER` (`/organizer`), `ROLE_ATTENDEE` (`/attendee`), and
`STAFF` (`/staff`). Users with multiple roles can access each corresponding
dashboard. The attendee dashboard links to My Tickets; ticket details load both
the ticket and its QR-code image. The staff dashboard is a placeholder.

Configure the Keycloak client with valid redirect URIs for the app's origin and
routes (including `/events/create`), and configure the app's origin under Web
Origins. Production hosting must serve `index.html` for these client-side paths.
The frontend sign-in check is for navigation only; protected backend endpoints
must validate access tokens independently.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
