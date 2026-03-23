# Project Context: gemini_prj

This document provides essential information for building, testing, and contributing to this project. Adhere to these mandates and conventions.

## Building and Running

- **Install Dependencies:** `npm install`
- **Build Project:** `npm run build` (Runs `tsc` and `vite build`)
- **Run in Development:** `npm run dev` (Starts the Vite development server)
- **Preview Build:** `npm run preview` (Locally preview the production build)

## Testing and Quality

- **Individual Checks:**
  - **Linting:** `npm run lint` (Runs ESLint)
  - **Type Checking:** `npm run build` (Includes `tsc -b`)

*Note: Automated tests (unit/e2e) are not yet configured for this project.*

## Development Conventions

- **Contributions:** Keep PRs small, focused, and linked to an existing issue.
- **Commit Messages:** Follow the [Conventional Commits](https://www.conventionalcommits.org/) standard.
- **Imports:** Use specific imports and follow the existing React and TypeScript conventions.
- **License Headers:** For all new source code files (`.ts`, `.tsx`, `.js`), include a license header if required by the project standards. (Currently not enforced in `package.json`).

## Documentation

- Documentation should be kept up to date in the root `README.md` or a `docs/` directory if created.
- Suggest documentation updates when code changes render existing documentation obsolete or incomplete.
