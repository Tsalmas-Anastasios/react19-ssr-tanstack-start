# Template SSR Project for REACT

## Setup project locally

### Setup Development Environment

1. Clone this project (or use it as template to create another repository inside the GitHub)
2. Open the project's directory either on a terminal or inside an IDE (like Visual Studio Code)
3. **[Follow this step only if you opened the project inside an IDE]** Open a terminal inside the IDE
4. Run the command `nvm use`. This command gets the node's version located inside the `.nvmrc` file and use it inside the terminal.
5. Run the command `npm i` in order to install all dependencies and devDependencies.
6. Copy-Paste the content of the `.env.example` inside the git-ignored `.env` or `.env.local` file.

### Setup the app's information

Inside the `package.json` file you can modify the following key-value pairs with your app's information:

- "name"
- "version"
- "description"
- "keywords"
- "homepage"
- "bugs"
- "repository"
- "license"
- "author"

You could also add scripts that you want inside the `scripts` object of the `package.json` file.

## Run the app

### Locally

```bash
nvm use
npm run front:dev
```

You can see your app running on port 3000, navigating to `http://localhost:3000`. If the 3000 port already taken by another procedure in your app, VITE runtime environment will guide you on what port your app is running printing the port inside the terminal that you run the above commands.

### Build for production

```bash
nvm use
npm run front:build
```

## Customize the components

As you can see, inside the app's directory is already created the following components:

- Generic Error Component (located at `src/components/generic-error-component.component.tsx`)
- Not found component (located at `src/components/not-found.component.tsx`)

These components are fully customizable and you can customize with your desired style.

## Important notes

### Core modules documentation

The structure of the app follows at 100% of the environment the documentations listed for modules that used by the system (for versions listed inside the `package.json` file):

- [Tanstack Query](https://tanstack.com/query/latest)
- [Tanstack Router](https://tanstack.com/router/latest)
- [Jotai](https://jotai.org/)
- [Mantine](https://mantine.dev/)
- [Zod](https://zod.dev/)

### Project Structure

The structure of the project is **your choice** but the recommended is the following:

```txt
src/
├── app/
│   ├── config/
│   ├── layouts/
│   ├── query/
│   ├── router/
│   └── shell/
├── assets/
├── domains/
│   ├── customer/
│   ├── session/
│   └── user/
├── routes/
└── shared/
```

#### Folder responsibilities

- `src/app`: app-level setup and shell code, such as Mantine theme config, the app query client, root router helpers, layouts, navigation, and authenticated shell UI.
- `src/routes`: TanStack Router file routes only. Keep route files focused on route composition, route validation, redirects, loaders, and rendering page/layout components.
- `src/domains`: business modules. Each domain owns its domain models, application queries/state/use cases, infrastructure services/mappers, and presentation components/pages/hooks.
- `src/shared`: generic reusable code with no business ownership and no imports from `src/domains`.
- `src/assets`: source-controlled static assets.

#### Domain module shape

Create only the folders that are useful for the domain. The standard shape is:

```txt
src/domains/<domain>/
├── domain/
│   ├── models/
│   ├── types/
│   ├── <domain>.rules.ts
│   └── <domain>.errors.ts
├── application/
│   ├── queries/
│   ├── state/
│   ├── ports/
│   └── use-cases/
├── infrastructure/
│   ├── <domain>.service.ts
│   ├── <domain>.dto.ts
│   └── <domain>.mapper.ts
├── presentation/
│   ├── pages/
│   ├── components/
│   ├── forms/
│   ├── hooks/
│   └── schemas/
└── index.ts
```

Layer responsibilities:

- `domain`: pure TypeScript models, types, rules, and errors. This layer must not depend on React, TanStack Query, TanStack Router, Mantine, services, or presentation code.
- `application`: domain use cases, TanStack Query options/mutations, application state, and ports.
- `infrastructure`: API services, DTOs, mappers, and implementation details for external systems.
- `presentation`: React pages, components, hooks, forms, and schemas for the domain UI.
- `index.ts`: the small public API for the domain. Prefer importing through it when another area needs domain functionality.

#### Route composition rules

Route paths are owned by `src/routes` and must be preserved unless a route change is intentional. Do not manually edit `routeTree.gen.ts`.

Route files should be thin. They may:

- define `createFileRoute`
- validate params/search
- run `beforeLoad` or loader logic
- handle redirects
- render a domain page or app layout component

Route files should not contain large JSX trees, direct API calls, service implementation details, or business rules. Move those pieces into `src/app`, `src/domains/<domain>`, or `src/shared` depending on ownership.

#### Import boundaries

Keep dependencies flowing inward and avoid circular ownership:

- `src/routes` may compose `src/app`, `src/domains`, and `src/shared`.
- `src/app` may use `src/shared` and domain public APIs.
- Domain `presentation` may use its own `application`/`domain` code and `src/shared`.
- Domain `application` may use its own `domain`, `infrastructure`, and `src/shared`.
- Domain `infrastructure` may use its own `domain` and `src/shared`.
- Domain `domain` must stay pure and independent.
- `src/shared` must not import from `src/app`, `src/routes`, or `src/domains`.

#### Naming conventions

Use the existing suffixes consistently:

- React components: `*.component.tsx`
- Hooks: `*.hook.ts`
- Services: `*.service.ts`
- Query options: `*.query.ts`
- Mutations: `*.mutation.ts`
- Query keys: `*.query-keys.ts`
- DTOs: `*.dto.ts`
- Mappers: `*.mapper.ts`
- Interfaces/models: `*.model.ts`
- Type aliases/unions: `*.type.ts`
- Zod schemas: `*.schema.ts`
- Utility modules: `*.utilities.ts`

## Integrate TailwindCSS inside the project

The TailwindCSS is optional and not already integrated with this app. This app is built with perspective of integrating the TailwindCSS inside the project.
In order to achieve this you should follow these steps:

1. Install the required modules to integrate TailwindCSS with Vite and the whole app environment. The modules are the `@tailwindcss/vite`, `tailwind-preset-mantine`, `@tailwindcss/postcss`, `prettier-plugin-tailwindcss`, `tailwindcss`. You can install all these modules using the following commands:

```bash
nvm use
npm i @tailwindcss/vite tailwind-preset-mantine
npm i -D @tailwindcss/postcss prettier-plugin-tailwindcss tailwindcss
```

2. In the root of the project (`./`) create a file named `tailwind.config.mjs` and add the following content:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
};
```

3. Inside the `postcss.config.mjs` file inside the plugins add the following:

```javascript
'@tailwindcss/postcss': {}
```

4. Inside the `.prettierrc` file add new plugin inside the `plugins` array (if it's not existed, add the `plugins` array):

```bash
"prettier-plugin-tailwindcss"
```

5. Inside the VITE configuration file (`vite.config.ts`), define a new plugin (importing it inside) inside the `plugins array` as following:

```typescript
tailwindcss(),
```

6. Inside the styles file (`./styles.css`), import the tailwind styles presetting the Mantine's ones in order to not overriding the Mantine's styles:

```css
@import 'tailwind-preset-mantine';
```

If you gone through all the steps with this way, your app is ready and running using TailwindCSS engine too!
